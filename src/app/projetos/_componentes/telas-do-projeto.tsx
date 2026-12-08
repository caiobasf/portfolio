import { cn } from "@/lib/cn";

export function TelasDoProjeto({ imagens, nome }: { imagens: string[]; nome: string }) {
  return (
    <ul className="grid items-start gap-4 md:grid-cols-2">
      {imagens.map((src, i) => (
        <li
          key={src}
          className={cn(
            "overflow-hidden rounded-2xl border border-line bg-bg-elevated",
            (i === 0 || imagens.length < 3) && "md:col-span-2",
          )}
        >
          <img src={src} alt={`Tela ${i + 1} de ${nome}`} loading="lazy" className="block h-auto w-full" />
        </li>
      ))}
    </ul>
  );
}
