import type { ReactNode } from "react";

/** Re-mounts on every navigation, so each screen settles in (see .page-enter). */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter flex w-full flex-1 flex-col">{children}</div>;
}
