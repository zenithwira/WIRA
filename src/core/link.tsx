import NextLink from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

/** Thin adapter so views can keep the `to` prop while using Next's client-side routing. */
export function Link({ to, children, ...rest }: { to: string; children: ReactNode } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  return (
    <NextLink href={to} {...rest}>
      {children}
    </NextLink>
  );
}
