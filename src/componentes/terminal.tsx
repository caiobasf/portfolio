"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useDragControls } from "motion/react";
import { career, nav, profile, projects, socials, terminalBanner, volunteering } from "@/content/site";
import { useTheme, useUI } from "@/componentes/provedores";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type Line = { id: number; kind: "in" | "out" | "err" | "muted" | "matrix"; text: string };

const PROMPT = "visitante@caiobasf:~$";

const HELP = [
  "comandos disponíveis:",
  "  help            mostra esta lista",
  "  whoami          quem sou eu",
  "  sobre           abre a bio",
  "  carreira        vai para a carreira",
  "  projetos        abre a página de projetos",
  "  voluntariado    abre a página de voluntariado",
  "  contato         como falar comigo",
  "  social          minhas redes",
  "  theme <modo>    light | dark | toggle",
  "  history         comandos digitados",
  "  date            data e hora",
  "  echo <texto>    repete o texto",
  "  clear           limpa a tela (ctrl+l)",
  "  exit            fecha o terminal",
];

const VISIBLE = ["help", "whoami", "sobre", "carreira", "projetos", "voluntariado", "contato", "social", "theme", "history", "date", "echo", "clear", "exit"];

const COFFEE = [
  "      ( (",
  "       ) )",
  "    ........",
  "    |      |]",
  "    \\      /",
  "     `----'",
  "  café servido. ☕ (418: I'm a teapot, mas abri uma exceção)",
];

export function Terminal() {
  const { terminalOpen, setTerminalOpen } = useUI();
  const reduce = usePrefersReducedMotion();
  const { setTheme, toggleTheme } = useTheme();
  const router = useRouter();
  const drag = useDragControls();
  const constraintsRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);

  const [lines, setLines] = useState<Line[]>(() =>
    terminalBanner.map((text, i) => ({ id: -i - 1, kind: "muted" as const, text })),
  );
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState<number | null>(null);

  useEffect(() => {
    if (terminalOpen) setTimeout(() => inputRef.current?.focus(), 120);
  }, [terminalOpen]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  const print = (kind: Line["kind"], ...texts: string[]) =>
    setLines((l) => [...l, ...texts.map((text) => ({ id: ++idRef.current, kind, text }))]);

  const go = (href: string, label: string) => {
    print("out", `abrindo ${label}…`);
    setTimeout(() => router.push(href), 250);
  };

  const run = (raw: string) => {
    const cmdline = raw.trim();
    print("in", cmdline);
    if (!cmdline) return;
    setHistory((h) => [...h, cmdline]);
    setCursor(null);

    const [cmd, ...args] = cmdline.split(/\s+/);
    const arg = args.join(" ");
    const c = cmd.toLowerCase();

    switch (c) {
      case "help":
        return print("out", ...HELP);
      case "whoami":
        return print("out", `${profile.fullName} (${profile.nickname})`, `${profile.role} · ${profile.location}`);
      case "sobre":
        return go("/sobre", "bio");
      case "carreira":
        print("out", ...career.map((c) => `  ${c.period.padEnd(16)} ${c.role} @ ${c.company}`));
        return go("/#carreira", "carreira");
      case "projetos":
        print("out", ...projects.map((p) => `  ${p.name.padEnd(14)} [${p.stack.map((s) => s.name).join(", ")}]`));
        return go("/#projetos", "projetos");
      case "voluntariado":
        print("out", ...volunteering.map((v) => `  ${v.period.padEnd(14)} ${v.role} @ ${v.organization}`));
        return go("/voluntariado", "voluntariado");
      case "cd": {
        const target = arg.replace(/^\/|\/$/g, "").toLowerCase();
        if (!target || target === "~" || target === "home") return go("/", "home");
        const page = nav.map((n) => ({ href: n.href, label: n.label.toLowerCase() })).find(
          (p) => p.label === target,
        );
        return page ? go(page.href, page.label) : print("err", `cd: ${arg}: diretório não encontrado`);
      }
      case "contato":
        return print("out", `e-mail: ${profile.email}`, "ou use os ícones do dock aqui embaixo.");
      case "social":
        return print("out", ...socials.map((s) => `  ${s.label.padEnd(10)} ${s.href}`));
      case "theme":
        if (arg === "light" || arg === "dark") {
          setTheme(arg);
          return print("out", `tema → ${arg}`);
        }
        if (!arg || arg === "toggle") {
          toggleTheme();
          return print("out", "tema alternado");
        }
        return print("err", "uso: theme light | dark | toggle");
      case "history":
        return print("out", ...[...history, cmdline].map((h, i) => `  ${String(i + 1).padStart(3)}  ${h}`));
      case "date":
        return print("out", new Date().toLocaleString("pt-BR"));
      case "echo":
        return print("out", arg);
      case "clear":
        return setLines([]);
      case "exit":
        print("muted", "até mais 👋");
        return setTimeout(() => setTerminalOpen(false), 300);

      case "sudo":
        return print(
          "err",
          `[sudo] senha para visitante: ********`,
          `visitante não está no arquivo sudoers. este incidente será reportado ao Caio. 🚨`,
        );
      case "matrix":
        if (reduce) return print("muted", "wake up, visitante… the matrix has you.");
        print("matrix", "");
        return setTimeout(() => print("muted", "wake up, visitante… the matrix has you."), 3600);
      case "coffee":
      case "cafe":
      case "café":
        return print("out", ...COFFEE);
      case "ls":
        return print("out", "sobre.txt  carreira/  projetos/  voluntariado/  .segredos");
      case "cat":
        if (arg.includes("segredo")) return print("out", "🥚 easter eggs: sudo, matrix, coffee, rm -rf /, 42, vim, ping, hire");
        if (arg.includes("sobre")) return print("out", profile.bio);
        return print("err", `cat: ${arg || "?"}: arquivo não encontrado`);
      case "rm":
        if (args.includes("-rf")) return print("err", "nice try. 😏 o portfólio está protegido por fé e backups.");
        return print("err", "rm: permissão negada");
      case "42":
        return print("out", "a resposta para a vida, o universo e tudo mais.");
      case "vim":
      case "vi":
        return print("out", "você entrou no vim. boa sorte para sair. (dica: :q! — ou só digite clear)");
      case ":q":
      case ":q!":
      case ":wq":
        return print("out", "parabéns, você saiu do vim. 🏆");
      case "ping":
        return print("out", "pong 🏓");
      case "hire":
      case "contratar":
        return print("out", "ótima decisão. 😄 manda um e-mail: " + profile.email);
      case "oi":
      case "ola":
      case "olá":
      case "hello":
        return print("out", "olá, humano. 👋 digite help.");
      default:
        return print("err", `comando não encontrado: ${cmd}. digite "help".`);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      run(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const next = cursor === null ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (cursor === null) return;
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(null);
        setInput("");
      } else {
        setCursor(next);
        setInput(history[next]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const match = VISIBLE.filter((c) => c.startsWith(input.toLowerCase()));
      if (match.length === 1) setInput(match[0] + " ");
      else if (match.length > 1) print("muted", match.join("  "));
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    } else if (e.key === "Escape") {
      setTerminalOpen(false);
    }
  };

  return (
    <>
      <div ref={constraintsRef} className="pointer-events-none fixed inset-3 z-[44]" />
      <AnimatePresence>
        {terminalOpen && (
          <motion.div
            key="terminal"
            role="dialog"
            aria-label="Terminal"
            drag
            dragListener={false}
            dragControls={drag}
            dragConstraints={constraintsRef}
            dragMomentum={false}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.96 }}
            transition={reduce ? { duration: 0.15 } : { type: "spring", stiffness: 380, damping: 30 }}
            className="fixed inset-x-3 bottom-[96px] z-[44] overflow-hidden rounded-xl border border-terminal-fg/10 bg-terminal-bg font-mono text-[13px] text-terminal-fg shadow-2xl shadow-black/50 sm:inset-x-auto sm:right-6 sm:bottom-[108px] sm:w-[560px]"
          >
            <div
              onPointerDown={(e) => drag.start(e)}
              className="flex cursor-grab touch-none items-center gap-2 border-b border-terminal-fg/10 bg-terminal-bar px-3 py-2.5 active:cursor-grabbing"
            >
              <button
                type="button"
                aria-label="Fechar terminal"
                onClick={() => setTerminalOpen(false)}
                onPointerDown={(e) => e.stopPropagation()}
                className="size-3 rounded-full bg-traffic-red"
              />
              <span className="size-3 rounded-full bg-traffic-yellow" />
              <span className="size-3 rounded-full bg-traffic-green" />
              <span className="flex-1 text-center text-xs text-terminal-muted">caiobasf — zsh</span>
              <span className="w-[52px]" />
            </div>

            <div
              ref={bodyRef}
              onClick={() => inputRef.current?.focus()}
              className="no-scrollbar h-[min(46vh,340px)] overflow-y-auto px-4 py-3 leading-relaxed"
            >
              {lines.map((l) =>
                l.kind === "matrix" ? (
                  <MatrixRain key={l.id} />
                ) : (
                  <div
                    key={l.id}
                    className={
                      l.kind === "err"
                        ? "whitespace-pre-wrap text-terminal-error"
                        : l.kind === "muted"
                          ? "whitespace-pre-wrap text-terminal-muted"
                          : "whitespace-pre-wrap"
                    }
                  >
                    {l.kind === "in" ? (
                      <>
                        <span className="text-terminal-muted">{PROMPT}</span> {l.text}
                      </>
                    ) : (
                      l.text || " "
                    )}
                  </div>
                ),
              )}

              <div className="flex items-center gap-2">
                <span className="shrink-0 text-terminal-muted">{PROMPT}</span>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  spellCheck={false}
                  autoCapitalize="off"
                  autoComplete="off"
                  aria-label="Comando"
                  className="min-w-0 flex-1 bg-transparent caret-terminal-fg outline-none"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MatrixRain() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const w = (canvas.width = canvas.offsetWidth * 2);
    const h = (canvas.height = 280);
    const size = 22;
    const cols = Math.floor(w / size);
    const drops = Array.from({ length: cols }, () => Math.random() * -20);
    const chars = "アイウエオカキクケコサシスセソ0123456789CAIOBASF";
    const css = getComputedStyle(document.documentElement);
    const bgColor = css.getPropertyValue("--terminal-bg").trim();
    const matrixColor = css.getPropertyValue("--terminal-matrix").trim();
    const id = setInterval(() => {
      ctx.globalAlpha = 0.18;
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;
      ctx.fillStyle = matrixColor;
      ctx.font = `${size}px monospace`;
      drops.forEach((y, i) => {
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * size, y * size);
        drops[i] = y * size > h && Math.random() > 0.95 ? 0 : y + 1;
      });
    }, 50);
    const stop = setTimeout(() => {
      clearInterval(id);
      setDone(true);
    }, 3500);
    return () => {
      clearInterval(id);
      clearTimeout(stop);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className={`my-1 h-[140px] w-full rounded transition-opacity duration-500 ${done ? "opacity-30" : ""}`}
    />
  );
}
