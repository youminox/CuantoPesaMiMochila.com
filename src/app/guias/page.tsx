import type { Metadata } from "next";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Todas las Guías y Comparativas de Mochilas y Equipo Ultraligero",
  description:
    "Explora todas las guías activas de CuantoPesaMiMochila.com: comparativas de mochilas, sacos, tiendas ultraligeras, bastones, filtros, hornillos y listas de peso.",
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default function GuiasIndexPage() {
  const published = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      title="Guías y Comparativas de Equipamiento y Peso"
      subtitle="Todas las reseñas de productos reales en Amazon, rankings por categoría y guías de planificación ultraligera actualmente publicadas."
      badge="Índice General Verificado"
      articles={published}
      currentPage={1}
      basePath="/guias"
    />
  );
}
