import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-11 w-full min-w-0 rounded-md border border-input bg-transparent px-3.5 py-2 text-base text-foreground transition-colors outline-none",
        "placeholder:text-muted-foreground/70 selection:bg-accent selection:text-accent-foreground",
        "hover:border-foreground/30 focus-visible:border-foreground/40",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-destructive",
        "md:text-sm",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
