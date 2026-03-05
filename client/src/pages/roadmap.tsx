import { useAppStore } from "@/lib/store";
import { CheckCircle2, Lock, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Roadmap() {
  const { progress } = useAppStore();

  return (
    <div className="space-y-6 pb-20 animate-in fade-in zoom-in-95 duration-300">
      <div className="bg-gradient-to-br from-primary to-secondary text-white rounded-3xl p-6 shadow-soft relative overflow-hidden">
        <div className="relative z-10 text-center space-y-2">
          <Star className="w-10 h-10 mx-auto fill-yellow-400 text-yellow-400" />
          <h1 className="text-3xl font-bold font-heading drop-shadow-sm">30-Day Challenge</h1>
          <p className="text-white/90 font-medium">Build a daily habit. Become fluent.</p>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-soft border border-border/50">
        <p className="text-muted-foreground font-bold text-sm text-center mb-6">Your Path to Mastery</p>
        
        <div className="relative">
          {/* Path line */}
          <div className="absolute left-6 top-4 bottom-4 w-1 bg-muted rounded-full" />
          
          <div className="space-y-4">
            {progress.roadmapProgress.map((isCompleted, index) => {
              const day = index + 1;
              const isToday = !isCompleted && (index === 0 || progress.roadmapProgress[index - 1]);
              const isLocked = !isCompleted && !isToday;
              
              return (
                <div key={day} className="flex items-center gap-4 relative">
                  <div className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg z-10 shrink-0 border-4",
                    isCompleted ? "bg-green-500 text-white border-green-500 shadow-md shadow-green-500/30" : 
                    isToday ? "bg-white text-primary border-primary shadow-lg scale-110" : 
                    "bg-muted text-muted-foreground border-muted"
                  )}>
                    {isCompleted ? <CheckCircle2 className="w-6 h-6" /> : day}
                  </div>
                  
                  <div className={cn(
                    "flex-1 p-4 rounded-2xl border transition-all",
                    isCompleted ? "bg-green-50/50 border-green-100" :
                    isToday ? "bg-primary/5 border-primary/20 shadow-sm" :
                    "bg-muted/10 border-transparent opacity-60"
                  )}>
                    <h3 className={cn(
                      "font-bold text-lg",
                      isCompleted ? "text-green-700" :
                      isToday ? "text-primary" : "text-muted-foreground"
                    )}>
                      Day {day}
                    </h3>
                    <p className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                      {isCompleted ? "Completed!" : isToday ? "Today's Goal" : "Locked"}
                      {isLocked && <Lock className="w-3 h-3" />}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}