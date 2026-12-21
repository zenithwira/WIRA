import type { ReactNode } from "react";

/** Re-mounted on every navigation: gives each page the original soft fade-in. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-in">{children}</div>;
}
