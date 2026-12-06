"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { RolagemSuave } from "@/componentes/rolagem-suave";

export type Theme = "light" | "dark";

type ThemeCtx = { theme: Theme; setTheme: (t: Theme) => void; toggleTheme: () => void };
const ThemeContext = createContext<ThemeCtx | null>(null);

export const preloadScript = `
(function(){try{
  var d=document.documentElement;
  var t=localStorage.getItem('theme');
  if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}
  if(t==='dark'){d.classList.add('dark');}
  if(localStorage.getItem('motion')==='reduced'){d.setAttribute('data-motion','reduced');}
  if(sessionStorage.getItem('welcomed')){d.setAttribute('data-welcomed','');}
}catch(e){}})();
`;

type UICtx = {
  chatOpen: boolean;
  terminalOpen: boolean;
  setChatOpen: (v: boolean) => void;
  setTerminalOpen: (v: boolean) => void;
  toggleChat: () => void;
  toggleTerminal: () => void;
};
const UIContext = createContext<UICtx | null>(null);

export function Provedores({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [chatOpen, setChatOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    setThemeState(document.documentElement.classList.contains("dark") ? "dark" : "light");
  }, []);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    document.documentElement.classList.toggle("dark", t === "dark");
    try {
      localStorage.setItem("theme", t);
    } catch {}
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "light" : "dark");
  }, [setTheme]);

  const openChat = useCallback((v: boolean) => {
    setChatOpen(v);
    if (v) setTerminalOpen(false);
  }, []);
  const openTerminal = useCallback((v: boolean) => {
    setTerminalOpen(v);
    if (v) setChatOpen(false);
  }, []);
  const toggleChat = useCallback(() => openChat(!chatOpen), [openChat, chatOpen]);
  const toggleTerminal = useCallback(() => openTerminal(!terminalOpen), [openTerminal, terminalOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggleChat();
      } else if (e.ctrlKey && !e.metaKey && !e.altKey && (e.code === "Backquote" || e.key === "`")) {
        e.preventDefault();
        toggleTerminal();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleChat, toggleTerminal]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      <UIContext.Provider
        value={{ chatOpen, terminalOpen, setChatOpen: openChat, setTerminalOpen: openTerminal, toggleChat, toggleTerminal }}
      >
        <RolagemSuave />
        {children}
      </UIContext.Provider>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme precisa estar dentro de <Provedores>");
  return ctx;
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI precisa estar dentro de <Provedores>");
  return ctx;
}
