"use client";

import dynamic from "next/dynamic";

const ChatRapido = dynamic(() => import("@/componentes/chat-rapido").then((m) => m.ChatRapido), { ssr: false });

export function Sobreposicoes() {
  return (
    <>
      <ChatRapido />
    </>
  );
}
