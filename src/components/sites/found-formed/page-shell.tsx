import type { ReactNode } from "react";
import { CursorLabel } from "./cursor-label";
import { RevealObserver } from "./reveal-observer";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function PageShell({
  children,
  lightHeader = false,
}: {
  children: ReactNode;
  lightHeader?: boolean;
}) {
  return (
    <>
      <SiteHeader initialOnDark={!lightHeader} />
      <main className="overflow-x-clip">{children}</main>
      <SiteFooter />
      <CursorLabel />
      <RevealObserver />
    </>
  );
}
