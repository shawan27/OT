import { useState } from "react";
import Sidebar, { MobileSidebarToggle } from "./Sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <header className="lg:hidden flex items-center gap-3 px-4 py-3 border-b bg-background sticky top-0 z-10">
          <MobileSidebarToggle onClick={() => setMobileOpen(true)} />
          <span className="font-semibold text-sm">OT Project Manager</span>
        </header>
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
