import Link from "next/link";
import type { ComponentProps } from "react";

const classe =
  "group inline-flex h-14 items-center rounded-full bg-fg px-8 text-base font-semibold whitespace-nowrap text-on-fg";

const classeDoTexto =
  "relative inline-block leading-5 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100";

export function BotaoSublinhado({ href, children, ...resto }: ComponentProps<"a">) {
  const texto = <span className={classeDoTexto}>{children}</span>;
  if (href?.startsWith("/")) {
    return (
      <Link href={href} className={classe}>
        {texto}
      </Link>
    );
  }
  return (
    <a href={href} className={classe} {...resto}>
      {texto}
    </a>
  );
}

export function BotaoSublinhadoAcao({ children, ...resto }: ComponentProps<"button">) {
  return (
    <button type="button" className={`${classe} cursor-pointer`} {...resto}>
      <span className={classeDoTexto}>{children}</span>
    </button>
  );
}
