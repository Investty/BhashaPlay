import { useEffect, useState } from "react";
import { useAppStore } from "@/lib/store";
import { X } from "lucide-react";

export default function AppOpenAd() {
  const { profile } = useAppStore();
  const [show, setShow] = useState(() => {
    // Only show once per session
    if (sessionStorage.getItem("app_open_ad_shown")) return false;
    return true;
  });
  const [timeLeft, setTimeLeft] = useState(3);

  useEffect(() => {
    if (profile.isPremium) {
      setShow(false);
      return;
    }
    
    if (show) {
      sessionStorage.setItem("app_open_ad_shown", "true");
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
    }
  }, [profile.isPremium, show]);

  if (!show || profile.isPremium) return null;

  return (
    <div className="fixed inset-0 z-[200] bg-background flex flex-col items-center justify-center p-6 animate-in fade-in duration-500">
      <div className="absolute top-safe right-4 mt-4 flex items-center gap-4">
        {timeLeft > 0 ? (
          <span className="text-sm font-bold text-muted-foreground bg-muted px-3 py-1.5 rounded-full">Continue in {timeLeft}s</span>
        ) : (
          <button onClick={() => setShow(false)} className="p-2 bg-muted/80 hover:bg-muted rounded-full transition-colors">
            <X className="w-5 h-5 text-foreground" />
          </button>
        )}
      </div>
      
      <div className="text-center w-full max-w-sm">
        <span className="text-sm font-bold text-primary mb-2 block">Welcome to BhashaPlay</span>
        <div className="w-full aspect-[3/4] bg-gradient-to-br from-primary/10 to-secondary/10 border border-border/50 rounded-3xl flex flex-col items-center justify-center shadow-inner gap-4 p-6">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm">
            <span className="text-2xl font-bold font-heading text-primary">BP</span>
          </div>
          <h2 className="text-xl font-bold text-foreground">Sponsor Message</h2>
          <p className="text-muted-foreground text-sm">App Open Ad Placeholder</p>
          <div className="mt-8 w-8 h-8 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
        </div>
      </div>
    </div>
  );
}