"use client";

import * as React from "react";
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

function ToggleGroup({ className, ...props }: React.ComponentProps<typeof ToggleGroupPrimitive.Root>) {
  return (
    <ToggleGroupPrimitive.Root data-slot="toggle-group" className={cn("flex flex-wrap gap-2", className)} {...props} />
  );
}

function ToggleGroupItem({ className, ...props }: React.ComponentProps<typeof ToggleGroupPrimitive.Item>) {
  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      className={cn(
        "min-h-11 rounded-md border border-edge px-4 py-2 text-base leading-5 font-[650] transition-colors duration-200 ease-flow hover:border-current data-[state=on]:border-gold data-[state=on]:bg-gold data-[state=on]:text-ink in-[.on-canal]:border-ivory",
        className
      )}
      {...props}
    />
  );
}

export { ToggleGroup, ToggleGroupItem };
