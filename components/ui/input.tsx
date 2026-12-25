import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type = "text", ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "min-h-[52px] w-full min-w-0 rounded-md border border-input bg-paper px-3.5 py-3 text-lg leading-6 text-ink transition-[border-color] duration-200 placeholder:text-muted-foreground hover:border-ink disabled:opacity-60 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  );
}

export { Input };
