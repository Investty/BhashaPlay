import { ReactNode } from "react";
import TopBar from "./TopBar";
import BottomNav from "./BottomNav";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background pb-20 max-w-md mx-auto relative shadow-2xl overflow-hidden">
      <TopBar />
      <main className="p-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}