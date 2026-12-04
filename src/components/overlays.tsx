"use client";

import dynamic from "next/dynamic";

const QuickChat = dynamic(() => import("@/components/quick-chat").then((m) => m.QuickChat), { ssr: false });
const Terminal = dynamic(() => import("@/components/terminal").then((m) => m.Terminal), { ssr: false });

export function Overlays() {
  return (
    <>
      <QuickChat />
      <Terminal />
    </>
  );
}
