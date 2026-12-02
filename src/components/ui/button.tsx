import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-[4px] text-center font-bold transition-[transform,box-shadow,background-color,border-color,color] duration-150 ease-out focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-hot disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-brand text-paper shadow-brand hover:bg-brand-deep hover:shadow-brand-lift hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-brand-press",
        outline:
          "border-2 border-navy bg-paper text-navy hover:border-brand hover:bg-navy/4 hover:text-brand",
        "outline-light":
          "border-2 border-paper/50 bg-transparent text-paper hover:border-paper hover:bg-paper/10",
        wa: "border-2 border-wa bg-paper text-wa-ink hover:bg-success-bg",
        ghost: "bg-transparent font-bold text-navy-bright hover:text-navy",
      },
      size: {
        default: "min-h-11 px-5 py-2.5 text-sm",
        sm: "min-h-10 px-4 py-2 text-xs sm:text-sm",
        lg: "min-h-12 px-6 py-2.5 text-sm sm:text-[0.95rem]",
        block: "min-h-11 w-full px-5 py-2.5 text-sm",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
