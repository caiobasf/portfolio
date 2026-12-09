"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { RolagemSuave } from "@/componentes/rolagem-suave";

export type PreferenciaDeTema = "system" | "light" | "dark";

const ORDEM_DOS_TEMAS: PreferenciaDeTema[] = ["system", "light", "dark"];
const TEMA_ESCURO_DO_SISTEMA = "(prefers-color-scheme: dark)";

type ThemeCtx = {
  preferencia: PreferenciaDeTema;
  setPreferencia: (p: PreferenciaDeTema) => void;
  alternarTema: () => void;
};
const ThemeContext = createContext<ThemeCtx | null>(null);

export const preloadScript = `
(function(){try{
  var d=document.documentElement;
  var t=localStorage.getItem('theme');
  var escuro=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);
  if(escuro){d.classList.add('dark');}
  if(sessionStorage.getItem('welcomed')){d.setAttribute('data-welcomed','');}
}catch(e){}})();
`;

type UICtx = {
  chatOpen: boolean;
  setChatOpen: (v: boolean) => void;
  toggleChat: () => void;
};
const UIContext = createContext<UICtx | null>(null);

export function Provedores({ children }: { children: React.ReactNode }) {
  const [preferencia, setPreferenciaState] = useState<PreferenciaDeTema | null>(null);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const salvo = localStorage.getItem("theme");
    setPreferenciaState(salvo === "light" || salvo === "dark" ? salvo : "system");
  }, []);

  useEffect(() => {
    if (!preferencia) return;
    const sistema = window.matchMedia(TEMA_ESCURO_DO_SISTEMA);
    const aplicar = () =>
      document.documentElement.classList.toggle("dark", preferencia === "dark" || (preferencia === "system" && sistema.matches));
    aplicar();
    sistema.addEventListener("change", aplicar);
    return () => sistema.removeEventListener("change", aplicar);
  }, [preferencia]);

  const setPreferencia = useCallback((p: PreferenciaDeTema) => {
    setPreferenciaState(p);
    try {
      if (p === "system") localStorage.removeItem("theme");
      else localStorage.setItem("theme", p);
    } catch {}
  }, []);

  const alternarTema = useCallback(() => {
    const atual = preferencia ?? "system";
    setPreferencia(ORDEM_DOS_TEMAS[(ORDEM_DOS_TEMAS.indexOf(atual) + 1) % ORDEM_DOS_TEMAS.length]);
  }, [preferencia, setPreferencia]);

  const toggleChat = useCallback(() => setChatOpen((aberto) => !aberto), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggleChat();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleChat]);

  return (
    <ThemeContext.Provider value={{ preferencia: preferencia ?? "system", setPreferencia, alternarTema }}>
      <UIContext.Provider value={{ chatOpen, setChatOpen, toggleChat }}>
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
