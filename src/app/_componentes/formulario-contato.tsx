"use client";

import { useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { contact, profile } from "@/content/site";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type Phase = "idle" | "fly" | "sent" | "crash" | "fail" | "error";
type Field = "name" | "email" | "message";
type Missing = Record<Field, boolean>;

const NONE: Missing = { name: false, email: false, message: false };
const FLY_MS = 1150;
const CRASH_MS = 1300;
const FAIL_MS = 2400;

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function PlaneIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={cn("fill-none stroke-current stroke-2", className)}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
      <path d="m21.854 2.147-10.94 10.939" />
    </svg>
  );
}

async function send(payload: Record<Field | "website", string>) {
  const res = await fetch("/api/contato", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (res.ok) return true;
  const body = (await res.json().catch(() => null)) as { error?: string } | null;
  if (body?.error === "not_configured") {
    const subject = encodeURIComponent(`[Portfólio] Mensagem de ${payload.name}`);
    const text = encodeURIComponent(`${payload.message}\n\n— ${payload.name} (${payload.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${text}`;
    return true;
  }
  return false;
}

const label = "flex flex-col gap-1.5 text-[13px] font-medium text-fg-muted";
const fieldBase =
  "w-full rounded-xl border bg-bg px-3.5 text-base font-normal text-fg placeholder:text-fg-muted transition-[border-color,box-shadow] duration-200";

export function FormularioContato() {
  const reduce = usePrefersReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const [missing, setMissing] = useState<Missing>(NONE);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const later = (fn: () => void, ms: number) => timers.current.push(setTimeout(fn, ms));

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (phase !== "idle" && phase !== "error") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const payload = { name: get("name"), email: get("email"), message: get("message"), website: get("website") };
    const bad: Missing = {
      name: !payload.name,
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email),
      message: !payload.message,
    };

    timers.current.forEach(clearTimeout);
    timers.current = [];

    if (bad.name || bad.email || bad.message) {
      setMissing(bad);
      setPhase("crash");
      later(() => setPhase("fail"), reduce ? 0 : CRASH_MS);
      later(() => setPhase("idle"), (reduce ? 0 : CRASH_MS) + FAIL_MS);
      const first = (Object.keys(bad) as Field[]).find((k) => bad[k]);
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus({ preventScroll: true });
      return;
    }

    setMissing(NONE);
    setPhase("fly");
    const [ok] = await Promise.all([send(payload).catch(() => false), wait(reduce ? 0 : FLY_MS)]);
    if (ok) {
      form.reset();
      setPhase("sent");
    } else {
      setPhase("error");
    }
  };

  const reset = () => {
    formRef.current?.reset();
    setMissing(NONE);
    setPhase("idle");
  };

  const fieldState = (k: Field) => ({
    "aria-invalid": missing[k] || undefined,
    onInput: () => missing[k] && setMissing((m) => ({ ...m, [k]: false })),
    className: cn(fieldBase, missing[k] ? "border-fg shadow-[0_0_0_1px_var(--fg)]" : "border-line"),
  });

  const ready = phase === "idle" || phase === "error";
  const done = phase === "sent" || phase === "fail";
  const status = {
    idle: "",
    fly: contact.form.status.sending,
    crash: contact.form.status.sending,
    sent: contact.form.status.sent,
    fail: contact.form.status.missing,
    error: contact.form.status.error,
  }[phase];

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={submit}
      className="relative flex flex-col gap-4 rounded-3xl border border-line bg-bg-elevated p-5 shadow-soft sm:p-7"
    >
      <label className={label} htmlFor="contact-name">
        {contact.form.name.label}
        <input
          id="contact-name"
          name="name"
          maxLength={100}
          autoComplete="name"
          placeholder={contact.form.name.placeholder}
          {...fieldState("name")}
          className={cn(fieldState("name").className, "h-[46px]")}
        />
      </label>

      <label className={label} htmlFor="contact-email">
        {contact.form.email.label}
        <input
          id="contact-email"
          name="email"
          type="email"
          maxLength={200}
          autoComplete="email"
          placeholder={contact.form.email.placeholder}
          {...fieldState("email")}
          className={cn(fieldState("email").className, "h-[46px]")}
        />
      </label>

      <label className={label} htmlFor="contact-message">
        {contact.form.message.label}
        <textarea
          id="contact-message"
          name="message"
          maxLength={4000}
          rows={4}
          placeholder={contact.form.message.placeholder}
          {...fieldState("message")}
          className={cn(fieldState("message").className, "resize-y py-3")}
        />
      </label>

      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="pointer-events-none absolute -left-[9999px] size-px opacity-0"
      />

      <button
        type="submit"
        aria-disabled={!ready || undefined}
        className={cn(
          "relative h-[50px] w-full cursor-pointer overflow-hidden rounded-full border border-fg text-base font-semibold transition-colors duration-200 focus-visible:outline-offset-[3px]",
          phase === "fail" ? "bg-bg-elevated text-fg" : "bg-fg text-on-fg",
          phase === "crash" && !reduce && "contact-shake",
        )}
      >
        <span
          className={cn(
            "absolute inset-0 flex items-center justify-center gap-2.5 transition-opacity duration-200",
            ready ? "opacity-100" : "opacity-0",
          )}
        >
          {contact.form.submit}
          <PlaneIcon className="size-[18px]" />
        </span>
        <span
          aria-hidden
          className={cn(
            "absolute inset-0 flex items-center justify-center gap-2.5 transition-opacity duration-[250ms]",
            done ? "opacity-100" : "opacity-0",
          )}
        >
          {phase === "sent" && <Check size={20} strokeWidth={2.4} />}
          {phase === "fail" && <X size={20} strokeWidth={2.4} />}
          {phase === "sent" ? contact.form.sent : phase === "fail" ? contact.form.missing : ""}
        </span>
        {!reduce && (
          <>
            <span aria-hidden className={cn("contact-wall", phase === "crash" && "contact-wall-on")} />
            <span
              aria-hidden
              className={cn(
                "contact-plane",
                phase === "fly" && "contact-plane-fly",
                phase === "crash" && "contact-plane-crash",
              )}
            >
              <PlaneIcon className="size-[22px]" />
            </span>
          </>
        )}
      </button>

      {phase === "sent" && (
        <button
          type="button"
          onClick={reset}
          className="cursor-pointer self-center px-2 py-1 text-sm text-fg-muted underline underline-offset-4"
        >
          {contact.form.again}
        </button>
      )}
      {phase === "error" && (
        <p role="alert" className="text-sm text-fg-muted">
          {contact.form.status.error}
        </p>
      )}
      <span role="status" aria-live="polite" className="sr-only">
        {phase === "error" ? "" : status}
      </span>
    </form>
  );
}
