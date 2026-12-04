import { chat, type ChatIntent } from "@/content/site";

export const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export function findAnswer(question: string): ChatIntent | { id: "fallback"; answer: string } {
  const text = normalize(question);
  const words = text.split(" ");
  let best: ChatIntent | null = null;
  let bestScore = 0;

  for (const intent of chat.intents) {
    let score = 0;
    for (const kw of intent.keywords) {
      if (kw.includes(" ")) {
        if (text.includes(kw)) score += 2;
      } else if (kw.length <= 3) {
        if (words.includes(kw)) score += 1;
      } else if (words.some((w) => w.startsWith(kw))) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = intent;
    }
  }

  return best ?? { id: "fallback", answer: chat.fallback };
}
