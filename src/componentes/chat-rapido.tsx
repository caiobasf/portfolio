"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, X } from "lucide-react";
import { chat, profile } from "@/content/site";
import { findAnswer } from "@/lib/chat-engine";
import { useUI } from "@/componentes/provedores";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type Msg = {
  id: number;
  role: "user" | "bot";
  text: string;
  link?: { label: string; href: string };
};

const suggestions = chat.intents.filter((i) => i.suggestion);
const thinkingDelay = () => 550 + Math.random() * 450;

export function ChatRapido() {
  const { chatOpen, setChatOpen } = useUI();
  const reduce = usePrefersReducedMotion();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);

  useEffect(() => {
    if (!chatOpen) return;
    const t = setTimeout(() => inputRef.current?.focus(), 150);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setChatOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [chatOpen, setChatOpen]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const ask = (question: string) => {
    const q = question.trim();
    if (!q || typing) return;
    setMessages((m) => [...m, { id: ++idRef.current, role: "user", text: q }]);
    setInput("");
    setTyping(true);
    inputRef.current?.focus();
    const result = findAnswer(q);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [
        ...m,
        {
          id: ++idRef.current,
          role: "bot",
          text: result.answer,
          link: "link" in result ? result.link : undefined,
        },
      ]);
    }, thinkingDelay());
  };

  const hasConversation = messages.length > 0;

  return (
    <AnimatePresence>
      {chatOpen && (
        <motion.div
          key="quick-chat"
          role="dialog"
          aria-label="Conversa rápida"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
          transition={reduce ? { duration: 0.15 } : { type: "spring", stiffness: 380, damping: 32 }}
          className="fixed inset-x-3 bottom-[96px] z-[45] mx-auto max-w-xl sm:bottom-[108px]"
        >
          <div className="overflow-hidden rounded-[22px] border border-line bg-bg-elevated shadow-soft">
            <div
              ref={listRef}
              className="no-scrollbar max-h-[min(52vh,420px)] space-y-3 overflow-y-auto px-4 pt-4 pb-2"
            >
              <BotBubble text={chat.greeting} animate={false} />
              {messages.map((m) =>
                m.role === "user" ? (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md bg-fg px-3.5 py-2 text-sm text-on-fg"
                  >
                    {m.text}
                  </motion.div>
                ) : (
                  <BotBubble
                    key={m.id}
                    text={m.text}
                    link={m.link}
                    onNavigate={() => setChatOpen(false)}
                  />
                ),
              )}
              {typing && <TypingDots />}
            </div>

            <div className="no-scrollbar flex gap-1.5 overflow-x-auto px-4 pt-1 pb-3">
              {suggestions.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => ask(s.suggestion!)}
                  className="shrink-0 rounded-full border border-line px-3 py-1.5 text-xs text-fg-muted transition-colors hover:bg-chip hover:text-fg"
                >
                  {s.suggestion}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="flex items-center gap-3 border-t border-line px-4 py-3"
            >
              <BotMark />
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={hasConversation ? "Pergunte mais alguma coisa…" : "Como posso ajudar você hoje?"}
                className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-fg-muted"
                aria-label="Sua pergunta"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                aria-label="Enviar"
                className="grid size-8 place-items-center rounded-full bg-fg text-on-fg transition-opacity disabled:opacity-25"
              >
                <ArrowUp size={16} />
              </button>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Fechar conversa"
                className="grid size-8 place-items-center rounded-full text-fg-muted transition-colors hover:bg-chip hover:text-fg"
              >
                <X size={16} />
              </button>
            </form>
          </div>
          <p className="mt-2 text-center text-[11px] text-fg-muted">
            Respostas pré-programadas · não é IA · Esc para fechar
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function BotMark() {
  const reduce = usePrefersReducedMotion();
  return (
    <span className="relative grid size-6 shrink-0 place-items-center" aria-hidden>
      <span className={`absolute inset-0 rounded-full bg-fg/15 ${reduce ? "" : "animate-ping"}`} />
      <span className="size-2.5 rounded-full bg-fg" />
    </span>
  );
}

function BotBubble({
  text,
  link,
  animate = true,
  onNavigate,
}: {
  text: string;
  link?: { label: string; href: string };
  animate?: boolean;
  onNavigate?: () => void;
}) {
  const reduce = usePrefersReducedMotion();
  const typed = animate && !reduce;
  const [shown, setShown] = useState(typed ? 0 : text.length);

  useEffect(() => {
    if (!typed) return;
    const id = setInterval(() => {
      setShown((n) => {
        if (n >= text.length) {
          clearInterval(id);
          return n;
        }
        return n + 2;
      });
    }, 14);
    return () => clearInterval(id);
  }, [typed, text]);

  const done = !typed || shown >= text.length;

  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex gap-2.5">
      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-chip text-[10px] font-semibold">
        {profile.name.split(" ").map((p) => p[0]).join("").slice(0, 2)}
      </span>
      <div className="max-w-[85%] text-sm leading-relaxed">
        <p>{typed ? text.slice(0, shown) : text}</p>
        {link && done && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {link.href.startsWith("/") ? (
              <Link
                href={link.href}
                onClick={onNavigate}
                className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium underline decoration-line underline-offset-4 hover:decoration-fg"
              >
                {link.label} →
              </Link>
            ) : (
              <a
                href={link.href}
                className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium underline decoration-line underline-offset-4 hover:decoration-fg"
              >
                {link.label} →
              </a>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

function TypingDots() {
  const reduce = usePrefersReducedMotion();
  return (
    <div className="flex gap-2.5">
      <span className="size-6 shrink-0 rounded-full bg-chip" />
      <div className="flex items-center gap-1 pt-1">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="size-1.5 rounded-full bg-fg-muted"
            animate={reduce ? { opacity: 0.7 } : { opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>
    </div>
  );
}
