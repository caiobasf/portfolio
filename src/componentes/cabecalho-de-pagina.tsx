import { cn } from "@/lib/cn";

export function CabecalhoDePagina({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-6">
      <div>
        {eyebrow && <p className="eyebrow text-xs">{eyebrow}</p>}
        <h1
          className={cn(
            "font-display text-[clamp(38px,5vw,60px)] leading-none font-bold tracking-[-0.03em] text-balance [font-stretch:118%]",
            eyebrow && "mt-3",
          )}
        >
          {title}
        </h1>
        {description && <p className="mt-4 max-w-[34rem] text-base leading-[26px] text-fg-muted">{description}</p>}
      </div>
      {action}
    </header>
  );
}

export function ContainerDePagina({ children, larga }: { children: React.ReactNode; larga?: boolean }) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1064px] px-5 pt-[170px] pb-40",
        larga && "md:px-10 xl:max-w-[1200px] 2xl:max-w-[1440px] 3xl:max-w-[1680px] 4xl:max-w-[2080px]",
      )}
    >
      {children}
    </div>
  );
}
