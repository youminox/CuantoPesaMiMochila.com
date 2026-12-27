import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const pageNum = Math.max(1, Number(page) || 1);
  return {
    title: `Guías y Comparativas de Equipo Ultraligero — Página ${pageNum}`,
    description: `Página ${pageNum} del índice de guías y comparativas de peso de mochila en CuantoPesaMiMochila.com.`,
    alternates: {
      canonical: pageNum <= 1 ? `${SITE_URL}/guias/` : `${SITE_URL}/guias/pagina/${pageNum}/`,
    },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Number(page);
  const published = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  const totalPages = Math.max(1, Math.ceil(published.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isInteger(pageNum) || pageNum < 1 || pageNum > totalPages) {
    notFound();
  }

  return (
    <ClusterHubView
      title="Guías y Comparativas de Equipamiento y Peso"
      subtitle="Todas las reseñas de productos reales en Amazon, rankings por categoría y guías de planificación ultraligera actualmente publicadas."
      badge="Índice General Verificado"
      articles={published}
      currentPage={pageNum}
      basePath="/guias"
    />
  );
}
