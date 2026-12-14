import { profile } from "@/content/site";

export function LinkCurriculo({ children }: { children: React.ReactNode }) {
  return (
    <a
      href={profile.resumeUrl}
      download="Curriculo Caio Ferreira.pdf"
      className="group inline-flex h-14 items-center rounded-full border border-line px-8 text-base font-semibold whitespace-nowrap transition-colors hover:bg-chip"
    >
      <span className="relative inline-block leading-5 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100">
        {children}
      </span>
    </a>
  );
}
