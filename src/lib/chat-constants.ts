export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/cuantopesamimochila-chat";

export const OPEN_CHAT_EVENT = "cpmm-open-chat";
export const PREFILL_CALCULATOR_EVENT = "cpmm-prefill-calculator";

export function openChat(initialPrompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(OPEN_CHAT_EVENT, {
      detail: { prompt: initialPrompt || "" },
    })
  );
}

export function scrollToCalculator(preset?: {
  routeType?: "albergues" | "autonomo" | "fast-hiking";
  duration?: "1-dia" | "fin-de-semana" | "travesia";
  climate?: "verano" | "3-estaciones" | "frio";
}) {
  if (typeof window === "undefined") return;
  if (preset) {
    window.dispatchEvent(new CustomEvent(PREFILL_CALCULATOR_EVENT, { detail: preset }));
  }
  const el = document.getElementById("calculadora-peso");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href = "/calculadora/";
  }
}
