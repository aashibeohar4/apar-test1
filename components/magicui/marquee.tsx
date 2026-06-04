import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

interface MarqueeProps extends ComponentPropsWithoutRef<"div"> {
  className?: string;
  /** Reverse the scroll direction. */
  reverse?: boolean;
  /** Pause the animation while hovering anywhere over the marquee. */
  pauseOnHover?: boolean;
  /** Scroll vertically instead of horizontally. */
  vertical?: boolean;
  /** How many times to repeat children to fill the track. */
  repeat?: number;
}

/**
 * Infinite, CSS-driven marquee. The `animate-marquee` keyframes live in
 * globals.css and are paused globally under `prefers-reduced-motion`.
 * Duplicated tracks are hidden from assistive tech so content is read once.
 */
export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  ...props
}: MarqueeProps) {
  return (
    <div
      {...props}
      className={cn(
        "group flex overflow-hidden p-2 [--duration:40s] [--gap:1rem] [gap:var(--gap)]",
        vertical ? "flex-col" : "flex-row",
        className,
      )}
    >
      {Array.from({ length: repeat }).map((_, i) => (
        <div
          key={i}
          aria-hidden={i > 0 ? true : undefined}
          className={cn("flex shrink-0 justify-around [gap:var(--gap)]", {
            "animate-marquee flex-row": !vertical,
            "animate-marquee-vertical flex-col": vertical,
            "group-hover:[animation-play-state:paused]": pauseOnHover,
            "[animation-direction:reverse]": reverse,
          })}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
