"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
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
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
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
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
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
          className="mb-3 flex h-[480px] w-[340px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#1e271f]/15 bg-[#faf5ee] shadow-2xl"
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
                  En línea · Peso Base &amp; Equipo UL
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
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[86%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#1e271f] text-[#faf5ee]"
                      : "border border-[#e2d5c3] bg-white text-[#1e271f]"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}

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
