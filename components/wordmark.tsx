import { cn } from "@/lib/utils";

/**
 * The APAR logotype — heavy, ultra-condensed, all-caps in Anton, echoing the
 * brand mark. Renders in the ember red by default; size via `text-*`.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "font-display uppercase leading-none tracking-[-0.02em] text-accent",
        className,
      )}
    >
      APAR
    </span>
  );
}
