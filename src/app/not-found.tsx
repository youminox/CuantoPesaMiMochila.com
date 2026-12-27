import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-24">
      <div className="wrap max-w-2xl text-center">
        <span className="font-script-note text-3xl font-bold text-[#c66b38]">
          ruta fuera del sendero
        </span>
        <h1 className="mt-2 font-display text-4xl font-black text-[#1e271f] sm:text-5xl">
          Página no encontrada (404)
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#465447]">
          La guía o comparativa que buscas no está disponible en esta ruta. Vuelve al inicio o usa nuestra Calculadora de Peso de Mochila para planificar tu próxima travesía.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-[#1e271f] px-6 py-3 text-xs font-extrabold text-[#faf5ee]"
          >
            Volver al Inicio
          </Link>
          <Link
            href="/calculadora/"
            className="rounded-full border border-[#1e271f]/20 bg-white px-6 py-3 text-xs font-extrabold text-[#1e271f]"
          >
            Abrir Calculadora de Peso
          </Link>
        </div>
      </div>
    </section>
  );
}
