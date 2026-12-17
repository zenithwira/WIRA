import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10", className)}>
      {children}
    </div>
  );
}

export const sectionTones = {
  white: "bg-white text-navy",
  ice: "bg-ice text-navy",
  navy: "bg-navy text-white on-dark",
  deep: "bg-deep text-white on-dark",
};

interface SectionProps {
  id?: string;
  tone?: keyof typeof sectionTones;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}

export function Section({ id, tone = "white", children, className, labelledBy }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("py-20 lg:py-28", sectionTones[tone], className)}
    >
      <Container>{children}</Container>
    </section>
  );
}

interface SectionHeadingProps {
  id?: string;
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
  className?: string;
}

export function SectionHeading({ id, title, intro, dark, className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 max-w-3xl lg:mb-14", className)}>
      <h2
        id={id}
        className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.75rem]"
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            dark ? "text-white/75" : "text-slate",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
