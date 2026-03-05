import { useEffect, useState } from "react";
import { useAppStore } from "@/lib/store";
import { X } from "lucide-react";

export default function InterstitialAd({ onComplete }: { onComplete: () => void }) {
  const { profile } = useAppStore();
  const [timeLeft, setTimeLeft] = useState(3);
  
  useEffect(() => {
    if (profile.isPremium) {
      onComplete();
      return;
    }
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, [profile.isPremium, onComplete]);

  if (profile.isPremium) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center p-6 animate-in fade-in duration-300">
      <div className="absolute top-safe right-4 mt-4 flex items-center gap-4">
        {timeLeft > 0 ? (
          <span className="text-sm font-bold text-muted-foreground bg-muted px-3 py-1.5 rounded-full">Reward in {timeLeft}s</span>
        ) : (
          <button onClick={onComplete} className="p-2 bg-muted/80 hover:bg-muted rounded-full transition-colors">
            <X className="w-5 h-5 text-foreground" />
          </button>
        )}
      </div>
      
      <div className="text-center w-full max-w-sm">
        <span className="text-[10px] text-muted-foreground uppercase tracking-widest mb-4 block">Sponsored Message</span>
        <div className="w-full aspect-video bg-gradient-to-br from-muted/50 to-muted border border-border/50 rounded-3xl flex flex-col items-center justify-center shadow-inner gap-2">
          <p className="font-bold text-muted-foreground/80">Video Ad Playing...</p>
          <div className="w-8 h-8 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
        </div>
      </div>
    </div>
  );
}