import { useAppStore } from "@/lib/store";

export default function BannerAd() {
  const { profile } = useAppStore();
  
  if (profile.isPremium) return null;
  
  return (
    <div className="w-full bg-muted/30 border border-border/50 rounded-xl p-3 flex flex-col items-center justify-center my-6 animate-in fade-in">
      <span className="text-[9px] text-muted-foreground uppercase tracking-widest mb-1">Advertisement</span>
      <div className="text-center font-bold text-muted-foreground/40 text-sm py-2">
        Banner Ad Placeholder
      </div>
    </div>
  );
}