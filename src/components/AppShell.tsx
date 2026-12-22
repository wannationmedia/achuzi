import type { ReactNode } from "react";
import { BottomNav } from "./BottomNav";
import { SideNav } from "./SideNav";
import { LivingBackground } from "./LivingBackground";

/**
 * Phone first: one column with a bottom tab bar (Android + iOS).
 * Laptop (lg+): a WANNATION-OS style side rail, wider content column.
 */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex h-dvh w-full bg-void-field">
      <LivingBackground />
      <SideNav />
      <div className="relative z-10 mx-auto flex h-dvh w-full max-w-md flex-col border-x border-panel-border/50 lg:max-w-3xl lg:border-x-0">
        <main
          id="main"
          tabIndex={-1}
          className="flex min-h-0 flex-1 flex-col overflow-y-auto outline-none"
          style={{ paddingTop: "env(safe-area-inset-top)" }}
        >
          {children}
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
