"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import { formatAmazonFetchedAt } from "@/lib/amazon-creators-client";

interface ChatRecommendedProduct {
  id?: string;
  asin?: string | null;
  title: string;
  badge?: string | null;
  weight_hint?: string | null;
  category?: string | null;
  url: string;
  image_url?: string | null;
  country?: "ES" | "US";
  live?: boolean;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean | null;
  is_out_of_stock?: boolean | null;
  fetched_at?: string | null;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommended_products?: ChatRecommendedProduct[];
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asistente de CuantoPesaMiMochila.com. Dime tu peso corporal, cuántos días dura tu ruta (Camino de Santiago, Pirineos, Patagonia, excursión de 1 día) o qué equipo llevas y te ayudo a calcular y aligerar tu mochila.";

const INITIAL_SUGGESTIONS = [
  "¿Cuánto debe pesar mi mochila para el Camino de Santiago?",
  "¿Cómo bajar mi peso base por debajo de 5 kg sin gastar de más?",
  "¿Osprey Exos 48 o Naturehike Rock 60L para trekking de 5 días?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("cpmm-visitor");
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegionChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("cpmm-region-change", onRegionChange);

    try {
      let vid = localStorage.getItem("cpmm_visitor_id");
      if (!vid) {
        vid = `cpmm-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("cpmm_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage errors
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
      window.removeEventListener("cpmm-region-change", onRegionChange);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  function trackProductClick(product: ChatRecommendedProduct) {
    try {
      const payload = JSON.stringify({
        action: "track_click",
        session_id: sessionId,
        visitor_id: visitorId,
        article_slug: product.asin || product.id || "chat-amazon-product",
        article_title: product.title,
        category: product.category || "chat-amazon",
        target_url: product.url,
        page_url: window.location.href,
      });
      if (typeof navigator.sendBeacon === "function") {
        const blob = new Blob([payload], { type: "application/json" });
        if (navigator.sendBeacon(CHAT_ENDPOINT, blob)) return;
      }
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    } catch {
      // never block navigation
    }
  }

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const activeRegion = detectUserAmazonRegion();
      setRegion(activeRegion);

      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          region: activeRegion,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        const recs: ChatRecommendedProduct[] = Array.isArray(data.recommended_products)
          ? data.recommended_products
          : [];
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.reply, recommended_products: recs },
        ]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este instante. Prueba en unos segundos o usa nuestra Calculadora Interactiva de Peso de Mochila arriba.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error temporal de conexión. Mientras tanto, prueba nuestra Calculadora Interactiva para sumar cada gramo y ver alternativas ultraligeras.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end">
      {open && (
        <div
          className="mb-3 flex h-[520px] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#1e271f]/15 bg-[#faf5ee] shadow-2xl"
          role="dialog"
          aria-label="Asesor de Peso de Mochila"
        >
          <div className="flex items-center justify-between bg-[#1e271f] px-4 py-3 text-[#faf5ee]">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e4be99] text-sm">
                🎒
              </span>
              <div>
                <p className="font-display text-sm font-black leading-none">
                  Asesor de Mochila
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-[#e4be99]">
                  En línea · Peso Base &amp; Amazon {region === "ES" ? "ES" : "US/Latam"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar chat"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-xs font-bold hover:bg-white/20 cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-xs">
            {messages.map((m, i) => {
              const products = m.recommended_products || [];
              const liveFetchedProduct = products.find(
                (p) =>
                  (p.country || region) === "ES" &&
                  p.live === true &&
                  Boolean(p.price_display) &&
                  Boolean(p.fetched_at)
              );

              return (
                <div key={i} className="space-y-2">
                  <div
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                        m.role === "user"
                          ? "bg-[#1e271f] text-[#faf5ee]"
                          : "border border-[#e2d5c3] bg-white text-[#1e271f]"
                      }`}
                    >
                      {m.content}
                    </div>
                  </div>

                  {m.role === "assistant" && products.length > 0 && (
                    <div className="space-y-2 pr-2">
                      {products.map((prod, pIdx) => {
                        const effectiveCountry = prod.country || region;
                        const canShowLivePrice =
                          effectiveCountry === "ES" &&
                          prod.live === true &&
                          Boolean(prod.price_display);
                        const imgKey = `${i}-${pIdx}-${prod.url}`;
                        const showImg = Boolean(prod.image_url) && !brokenImages[imgKey];

                        return (
                          <div
                            key={imgKey}
                            className="rounded-2xl border border-[#e2d5c3] bg-white p-2.5 shadow-xs"
                          >
                            <div className="flex items-start gap-2.5">
                              {showImg && prod.image_url && (
                                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[#ede2d4] bg-white p-1">
                                  <img
                                    src={prod.image_url}
                                    alt={prod.title}
                                    loading="lazy"
                                    onError={() =>
                                      setBrokenImages((prev) => ({ ...prev, [imgKey]: true }))
                                    }
                                    className="max-h-full max-w-full object-contain"
                                  />
                                </div>
                              )}
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-1">
                                  {prod.badge && (
                                    <span className="rounded-full bg-[#e4be99]/65 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-[#1e271f]">
                                      {prod.badge}
                                    </span>
                                  )}
                                  {prod.weight_hint && (
                                    <span className="rounded-full bg-[#faf5ee] px-2 py-0.5 font-mono text-[9px] font-bold text-[#c66b38]">
                                      {prod.weight_hint}
                                    </span>
                                  )}
                                </div>

                                <p className="mt-1 line-clamp-2 font-display text-xs font-black leading-snug text-[#1e271f]">
                                  {prod.title}
                                </p>

                                {effectiveCountry === "ES" &&
                                  prod.live === true &&
                                  prod.is_out_of_stock && (
                                    <p className="mt-1 text-[10px] font-bold text-amber-800">
                                      ⚠ Temporalmente sin stock
                                    </p>
                                  )}

                                {canShowLivePrice && !prod.is_out_of_stock && (
                                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                                    <span className="font-mono text-xs font-black text-[#1e271f]">
                                      {prod.price_display}
                                    </span>
                                    {prod.list_price_display &&
                                      prod.list_price_display !== prod.price_display && (
                                        <span className="font-mono text-[10px] text-[#6c776b] line-through">
                                          {prod.list_price_display}
                                        </span>
                                      )}
                                    {prod.savings_percentage && prod.savings_percentage > 0 && (
                                      <span className="rounded-full bg-emerald-700 px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-white">
                                        -{prod.savings_percentage}%
                                      </span>
                                    )}
                                    {prod.in_stock && (
                                      <span className="text-[10px] font-extrabold text-emerald-700">
                                        ✓ En stock
                                      </span>
                                    )}
                                  </div>
                                )}

                                <a
                                  href={prod.url}
                                  target="_blank"
                                  rel="nofollow sponsored noopener noreferrer"
                                  onClick={() => trackProductClick(prod)}
                                  className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#1e271f] px-3 py-1 text-[10px] font-extrabold text-[#faf5ee] transition-colors hover:bg-[#314033]"
                                >
                                  <span>
                                    {effectiveCountry === "ES"
                                      ? "Ver en Amazon España"
                                      : "Ver en Amazon USA/Latam"}
                                  </span>
                                  <span>→</span>
                                </a>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                      {liveFetchedProduct?.fetched_at && (
                        <p className="px-1 text-[9px] text-[#6c776b]">
                          Precios Amazon.es consultados el{" "}
                          {formatAmazonFetchedAt(liveFetchedProduct.fetched_at)}.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#e2d5c3] bg-white px-3.5 py-2 text-[#6c776b]">
                  Calculando recomendación...
                </div>
              </div>
            )}

            {messages.length <= 2 && !loading && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => sendMessage(s)}
                    className="rounded-full border border-[#1e271f]/15 bg-[#f4ebdf] px-3 py-1.5 text-left text-[11px] font-semibold text-[#1e271f] hover:bg-[#e4be99] transition-colors cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#e2d5c3] bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ej: Camino 7 días, peso 72 kg..."
              className="flex-1 rounded-full border border-[#e2d5c3] bg-[#faf5ee] px-3.5 py-2 text-xs text-[#1e271f] outline-none focus:border-[#1e271f]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-full bg-[#1e271f] px-3.5 py-2 text-xs font-extrabold text-[#faf5ee] disabled:opacity-45 cursor-pointer"
            >
              Enviar
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-full bg-[#1e271f] px-4 py-3 text-xs font-extrabold text-[#faf5ee] shadow-xl hover:bg-[#314033] transition-transform hover:-translate-y-0.5 cursor-pointer"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e4be99] text-xs text-[#1e271f]">
          💬
        </span>
        <span>{open ? "Cerrar asesor" : "¿Dudas de peso?"}</span>
      </button>
    </div>
  );
}
