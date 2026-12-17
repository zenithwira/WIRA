// @ts-nocheck
import { cn } from "../../utils/cn";

export const buttonVariants = {
  primary:
    "bg-electric text-white hover:bg-electric-dark shadow-[0_10px_24px_-10px_rgba(20,121,232,0.7)]",
  secondary: "bg-navy text-white hover:bg-deep",
  "ghost-light":
    "border border-white/40 text-white hover:bg-white hover:text-navy",
  "ghost-dark":
    "border border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-white",
};

export const buttonSizes = {
  sm: "h-10 px-4 text-[13px]",
  md: "h-12 px-6 text-sm",
  lg: "h-14 px-8 text-[15px]",
};

export const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-md font-extrabold uppercase tracking-[0.06em] transition-colors duration-150 whitespace-nowrap select-none disabled:opacity-50 disabled:cursor-not-allowed";

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...h
}) {
  return (
    <button
      className={cn(
        buttonBase,
        buttonVariants[variant],
        buttonSizes[size],
        className,
      )}
      {...h}
    >
      {children}
    </button>
  );
}

export function LinkButton({
  variant = "primary",
  size = "md",
  className,
  children,
  ...h
}) {
  return (
    <a
      className={cn(
        buttonBase,
        buttonVariants[variant],
        buttonSizes[size],
        className,
      )}
      {...h}
    >
      {children}
    </a>
  );
}
