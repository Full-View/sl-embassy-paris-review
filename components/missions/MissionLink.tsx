import type { ReactNode } from "react";
import { isExternal } from "./data";

/** Link to a mission website: external sites open in a new tab, pages in this app (e.g. /paris) open in place. */
export function MissionLink({
  url,
  className,
  id,
  children,
}: {
  url: string;
  className?: string;
  id?: string;
  children: ReactNode;
}) {
  const external = isExternal(url);
  return (
    <a
      id={id}
      className={className}
      href={url}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
    >
      {children}
    </a>
  );
}
