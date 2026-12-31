import { AMAZON_TAG_ES, type AmazonStoreRegion } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

export interface LiveAmazonProduct {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at?: string;
}

export interface LiveAmazonVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleResult {
  live: boolean;
  items: Record<string, LiveAmazonProduct>;
  searches: Record<string, LiveAmazonProduct[]>;
  dimensions: string[];
  variations: LiveAmazonVariation[];
  reason?: string;
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const CLIENT_CACHE_TTL_MS = 10 * 60 * 1000;
const EMPTY_CACHE_TTL_MS = 2 * 60 * 1000;
const ASIN_RE = /^[A-Z0-9]{10}$/;
const MAX_QUERIES_PER_BUNDLE = 6;
const MAX_ASINS_PER_BUNDLE = 10;

const itemCache = new Map<string, CacheEntry<LiveAmazonProduct | null>>();
const searchCache = new Map<string, CacheEntry<LiveAmazonProduct[]>>();
const variationCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: LiveAmazonVariation[] }>
>();
const inFlightBundles = new Map<string, Promise<AmazonBundleResult>>();
const inFlightSearches = new Map<string, Promise<LiveAmazonProduct[]>>();
const inFlightVariations = new Map<
  string,
  Promise<{ dimensions: string[]; variations: LiveAmazonVariation[] }>
>();

function getFresh<T>(map: Map<string, CacheEntry<T>>, key: string): T | undefined {
  const entry = map.get(key);
  if (!entry) return undefined;
  if (Date.now() > entry.expiresAt) {
    map.delete(key);
    return undefined;
  }
  return entry.value;
}

function setFresh<T>(map: Map<string, CacheEntry<T>>, key: string, value: T, ttl = CLIENT_CACHE_TTL_MS) {
  map.set(key, { value, expiresAt: Date.now() + ttl });
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

export function isLivePriceEligible(
  region: AmazonStoreRegion,
  liveItem?: { price_display?: string | null } | null
): boolean {
  return region === "ES" && Boolean(liveItem?.price_display);
}

export function formatAmazonFetchedAt(iso?: string | null): string {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(d);
  } catch {
    return "";
  }
}

export function pickBestSearchProduct(
  results: LiveAmazonProduct[] | undefined
): LiveAmazonProduct | null {
  if (!Array.isArray(results) || results.length === 0) return null;
  const inStockWithPrice = results.find(
    (item) => item.in_stock && !item.is_out_of_stock && Boolean(item.price_display)
  );
  if (inStockWithPrice) return inStockWithPrice;
  const inStock = results.find((item) => item.in_stock && !item.is_out_of_stock);
  return inStock || results[0] || null;
}

async function fetchSingleBundleChunk(payload: {
  asins: string[];
  searchQueries: string[];
  variationAsin?: string;
}): Promise<AmazonBundleResult> {
  const key = JSON.stringify({
    a: [...payload.asins].sort(),
    q: [...payload.searchQueries].sort(),
    v: payload.variationAsin || "",
  });

  const existing = inFlightBundles.get(key);
  if (existing) return existing;

  const promise = (async (): Promise<AmazonBundleResult> => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6500);
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          action: "bundle",
          country: "ES",
          partner_tag: AMAZON_TAG_ES,
          asins: payload.asins,
          search_queries: payload.searchQueries,
          variation_asin: payload.variationAsin || undefined,
        }),
      });
      if (!res.ok) {
        return { live: false, items: {}, searches: {}, dimensions: [], variations: [] };
      }
      const data = await res.json().catch(() => null);
      if (!data || !data.ok) {
        return { live: false, items: {}, searches: {}, dimensions: [], variations: [] };
      }

      const items: Record<string, LiveAmazonProduct> = data.items || {};
      const searches: Record<string, LiveAmazonProduct[]> = data.searches || {};
      const dimensions: string[] = Array.isArray(data.dimensions) ? data.dimensions : [];
      const variations: LiveAmazonVariation[] = Array.isArray(data.variations)
        ? data.variations
        : [];

      const ttl = data.live ? CLIENT_CACHE_TTL_MS : EMPTY_CACHE_TTL_MS;
      for (const a of payload.asins) {
        setFresh(itemCache, a, items[a] || null, ttl);
      }
      for (const q of payload.searchQueries) {
        const list = Array.isArray(searches[q]) ? searches[q] : [];
        setFresh(searchCache, q, list, list.length > 0 ? CLIENT_CACHE_TTL_MS : EMPTY_CACHE_TTL_MS);
        for (const it of list) {
          if (it.asin) setFresh(itemCache, it.asin, it, CLIENT_CACHE_TTL_MS);
        }
      }
      if (payload.variationAsin) {
        setFresh(
          variationCache,
          payload.variationAsin,
          { dimensions, variations },
          variations.length > 0 ? CLIENT_CACHE_TTL_MS : EMPTY_CACHE_TTL_MS
        );
      }

      return {
        live: Boolean(data.live),
        items,
        searches,
        dimensions,
        variations,
        reason: data.reason,
      };
    } catch {
      return { live: false, items: {}, searches: {}, dimensions: [], variations: [] };
    } finally {
      clearTimeout(timeoutId);
      inFlightBundles.delete(key);
    }
  })();

  inFlightBundles.set(key, promise);
  return promise;
}

export async function fetchAmazonBundle(params: {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  country?: AmazonStoreRegion;
}): Promise<AmazonBundleResult> {
  const country = params.country || "ES";
  if (country !== "ES") {
    return { live: false, items: {}, searches: {}, dimensions: [], variations: [] };
  }

  const cleanAsins = Array.from(
    new Set(
      (params.asins || [])
        .map((a) => String(a || "").trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  );
  const cleanQueries = Array.from(
    new Set((params.searchQueries || []).map((q) => String(q || "").trim()).filter(Boolean))
  );
  const cleanVarAsin =
    params.variationAsin && ASIN_RE.test(params.variationAsin.trim().toUpperCase())
      ? params.variationAsin.trim().toUpperCase()
      : undefined;

  const items: Record<string, LiveAmazonProduct> = {};
  const searches: Record<string, LiveAmazonProduct[]> = {};
  let dimensions: string[] = [];
  let variations: LiveAmazonVariation[] = [];

  const missingAsins: string[] = [];
  for (const a of cleanAsins) {
    const cached = getFresh(itemCache, a);
    if (cached !== undefined) {
      if (cached) items[a] = cached;
    } else {
      missingAsins.push(a);
    }
  }

  const missingQueries: string[] = [];
  for (const q of cleanQueries) {
    const cached = getFresh(searchCache, q);
    if (cached !== undefined) {
      searches[q] = cached;
    } else {
      missingQueries.push(q);
    }
  }

  let missingVarAsin: string | undefined = cleanVarAsin;
  if (cleanVarAsin) {
    const cachedVar = getFresh(variationCache, cleanVarAsin);
    if (cachedVar !== undefined) {
      dimensions = cachedVar.dimensions;
      variations = cachedVar.variations;
      missingVarAsin = undefined;
    }
  }

  const asinChunks = chunkArray(missingAsins, MAX_ASINS_PER_BUNDLE);
  const queryChunks = chunkArray(missingQueries, MAX_QUERIES_PER_BUNDLE);
  const chunkCount = Math.max(asinChunks.length, queryChunks.length, missingVarAsin ? 1 : 0);

  let reason: string | undefined;

  if (chunkCount > 0) {
    const requests: Promise<AmazonBundleResult>[] = [];
    for (let i = 0; i < chunkCount; i++) {
      requests.push(
        fetchSingleBundleChunk({
          asins: asinChunks[i] || [],
          searchQueries: queryChunks[i] || [],
          variationAsin: i === 0 ? missingVarAsin : undefined,
        })
      );
    }

    const responses = await Promise.all(requests);
    for (const res of responses) {
      Object.assign(items, res.items);
      Object.assign(searches, res.searches);
      if (res.variations.length > 0) {
        variations = res.variations;
        dimensions = res.dimensions;
      }
      if (!reason && res.reason) reason = res.reason;
    }
  }

  const live =
    Object.keys(items).length > 0 ||
    Object.values(searches).some((list) => list.length > 0) ||
    variations.length > 0;

  return { live, items, searches, dimensions, variations, reason };
}

export async function fetchAmazonSearchAlternatives(
  query: string,
  excludeAsin?: string,
  limit = 3
): Promise<LiveAmazonProduct[]> {
  const clean = query.trim();
  if (!clean) return [];

  const cached = getFresh(searchCache, clean);
  if (cached !== undefined) {
    return cached
      .filter((it) => it.in_stock && !it.is_out_of_stock && it.asin !== excludeAsin)
      .slice(0, limit);
  }

  const existing = inFlightSearches.get(clean);
  if (existing) {
    const list = await existing;
    return list
      .filter((it) => it.in_stock && !it.is_out_of_stock && it.asin !== excludeAsin)
      .slice(0, limit);
  }

  const promise = (async (): Promise<LiveAmazonProduct[]> => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          action: "search",
          country: "ES",
          partner_tag: AMAZON_TAG_ES,
          keywords: clean,
          limit: 4,
        }),
      });
      if (!res.ok) return [];
      const data = await res.json().catch(() => null);
      const results: LiveAmazonProduct[] = Array.isArray(data?.results) ? data.results : [];
      setFresh(searchCache, clean, results, results.length > 0 ? CLIENT_CACHE_TTL_MS : EMPTY_CACHE_TTL_MS);
      return results;
    } catch {
      return [];
    } finally {
      clearTimeout(timeoutId);
      inFlightSearches.delete(clean);
    }
  })();

  inFlightSearches.set(clean, promise);
  const all = await promise;
  return all
    .filter((it) => it.in_stock && !it.is_out_of_stock && it.asin !== excludeAsin)
    .slice(0, limit);
}

export async function fetchAmazonVariations(
  asin: string
): Promise<{ dimensions: string[]; variations: LiveAmazonVariation[] }> {
  const clean = asin.trim().toUpperCase();
  if (!ASIN_RE.test(clean)) return { dimensions: [], variations: [] };

  const cached = getFresh(variationCache, clean);
  if (cached !== undefined) return cached;

  const existing = inFlightVariations.get(clean);
  if (existing) return existing;

  const promise = (async () => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          action: "variations",
          country: "ES",
          partner_tag: AMAZON_TAG_ES,
          asin: clean,
        }),
      });
      if (!res.ok) return { dimensions: [], variations: [] };
      const data = await res.json().catch(() => null);
      const result = {
        dimensions: Array.isArray(data?.dimensions) ? (data.dimensions as string[]) : [],
        variations: Array.isArray(data?.variations)
          ? (data.variations as LiveAmazonVariation[])
          : [],
      };
      setFresh(
        variationCache,
        clean,
        result,
        result.variations.length > 0 ? CLIENT_CACHE_TTL_MS : EMPTY_CACHE_TTL_MS
      );
      return result;
    } catch {
      return { dimensions: [], variations: [] };
    } finally {
      clearTimeout(timeoutId);
      inFlightVariations.delete(clean);
    }
  })();

  inFlightVariations.set(clean, promise);
  return promise;
}
