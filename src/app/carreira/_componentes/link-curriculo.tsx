import { Download } from "lucide-react";
import { profile } from "@/content/site";
import { isPlaceholder } from "@/lib/placeholder";
import { cn } from "@/lib/cn";

export function LinkCurriculo({ className, children }: { className?: string; children: React.ReactNode }) {
  const missing = isPlaceholder(profile.resumeUrl);
  return (
    <a
      href={missing ? undefined : profile.resumeUrl}
      download={missing ? undefined : true}
      aria-disabled={missing || undefined}
      className={cn(
        "inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium transition-colors",
        missing ? "opacity-60" : "hover:bg-chip",
        className,
      )}
    >
      <Download size={16} strokeWidth={2} aria-hidden />
      {children}
    </a>
  );
}
