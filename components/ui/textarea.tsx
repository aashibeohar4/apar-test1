import * as React from "react";

import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-28 w-full rounded-md border border-input bg-transparent px-3.5 py-2.5 text-base text-foreground transition-colors outline-none field-sizing-content",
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

export { Textarea };
