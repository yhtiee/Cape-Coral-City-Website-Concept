import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-transparent font-sans text-[17px] leading-[22px] font-[650] no-underline transition-[background-color,border-color,color,scale] duration-200 ease-flow active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-gold-deep",
        dark: "bg-ink text-ivory hover:bg-canal",
        outline: "border-edge bg-transparent hover:border-current in-[.on-canal]:border-ivory in-[.on-canal]:hover:bg-ivory in-[.on-canal]:hover:text-canal",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-canal underline decoration-1 underline-offset-4 hover:decoration-2 in-[.on-canal]:text-ivory",
      },
      size: {
        default: "min-h-12 px-6 py-3",
        sm: "min-h-11 px-4 py-2 text-base",
        text: "min-h-11 px-0 py-0",
        icon: "size-12",
        step: "size-[clamp(3rem,9svh,4rem)] text-[34px]",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size: size ?? (variant === "link" ? "text" : "default") }), className)}
      {...(asChild ? {} : { type: props.type ?? "button" })}
      {...props}
    />
  );
}

export { Button, buttonVariants };
