"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { RolagemSuave } from "@/componentes/rolagem-suave";

export const preloadScript = `
(function(){try{
  if(sessionStorage.getItem('welcomed')){document.documentElement.setAttribute('data-welcomed','');}
}catch(e){}})();
`;

type UICtx = {
  chatOpen: boolean;
  setChatOpen: (v: boolean) => void;
  toggleChat: () => void;
};
const UIContext = createContext<UICtx | null>(null);

export function Provedores({ children }: { children: React.ReactNode }) {
  const [chatOpen, setChatOpen] = useState(false);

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
    <UIContext.Provider value={{ chatOpen, setChatOpen, toggleChat }}>
      <RolagemSuave />
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI precisa estar dentro de <Provedores>");
  return ctx;
}
