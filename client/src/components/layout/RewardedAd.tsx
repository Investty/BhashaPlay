import { useEffect, useState } from "react";
import { useAppStore } from "@/lib/store";
import { X, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function RewardedAd({ onReward, onCancel }: { onReward: () => void, onCancel: () => void }) {
  const { profile } = useAppStore();
  const [timeLeft, setTimeLeft] = useState(5);
  const [isPlaying, setIsPlaying] = useState(false);
  const [rewardGranted, setRewardGranted] = useState(false);
  
  useEffect(() => {
    if (profile.isPremium) {
      onReward();
      return;
    }
    
    if (isPlaying) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            setRewardGranted(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      
      return () => clearInterval(timer);
    }
  }, [profile.isPremium, isPlaying, onReward]);

  if (profile.isPremium) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm flex flex-col items-center justify-center p-6 animate-in fade-in duration-300">
      
      {!isPlaying && !rewardGranted ? (
        <div className="bg-white rounded-3xl p-6 shadow-soft w-full max-w-sm text-center">
          <PlayCircle className="w-16 h-16 text-primary mx-auto mb-4" />
          <h2 className="text-xl font-bold font-heading mb-2">Watch an Ad</h2>
          <p className="text-muted-foreground text-sm mb-6">Watch a short video to get your Streak Freeze!</p>
          <div className="space-y-3">
            <Button className="w-full h-12 rounded-2xl font-bold" onClick={() => setIsPlaying(true)}>
              Play Video
            </Button>
            <Button variant="ghost" className="w-full rounded-xl" onClick={onCancel}>
              Cancel
            </Button>
          </div>
        </div>
      ) : rewardGranted ? (
        <div className="bg-white rounded-3xl p-6 shadow-soft w-full max-w-sm text-center">
          <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
            <X className="w-8 h-8 hidden" />
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </div>
          <h2 className="text-xl font-bold font-heading mb-2">Reward Granted!</h2>
          <p className="text-muted-foreground text-sm mb-6">You've earned a Streak Freeze.</p>
          <Button className="w-full h-12 rounded-2xl font-bold bg-green-500 hover:bg-green-600" onClick={onReward}>
            Continue
          </Button>
        </div>
      ) : (
        <div className="text-center w-full max-w-sm">
          <div className="absolute top-safe right-4 mt-4 flex items-center gap-4">
            <span className="text-sm font-bold text-muted-foreground bg-muted px-3 py-1.5 rounded-full">
              Reward in {timeLeft}s
            </span>
          </div>
          <span className="text-[10px] text-muted-foreground uppercase tracking-widest mb-4 block">Sponsored Message</span>
          <div className="w-full aspect-video bg-gradient-to-br from-muted/50 to-muted border border-border/50 rounded-3xl flex flex-col items-center justify-center shadow-inner gap-2">
            <p className="font-bold text-muted-foreground/80">Video Ad Playing...</p>
            <div className="w-8 h-8 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
          </div>
        </div>
      )}
    </div>
  );
}