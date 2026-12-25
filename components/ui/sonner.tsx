"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

function Toaster(props: ToasterProps) {
  return (
    <Sonner
      position="bottom-center"
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: "flex w-full items-start gap-3 bg-ink p-4 font-sans text-base leading-6 text-ivory sm:w-[420px]",
          title: "font-[650]",
          description: "text-small text-ivory/85",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
