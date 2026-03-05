import { useState } from "react";
import { useAppStore } from "@/lib/store";
import { Link } from "wouter";
import { Play, Calendar, Star, Clock, ArrowRight, Zap, Shield, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import BannerAd from "@/components/layout/BannerAd";
import RewardedAd from "@/components/layout/RewardedAd";

export default function Dashboard() {
  const { currentLanguage, progress, profile, getUserLevel, addStreakFreeze } = useAppStore();
  const [showRewardedAd, setShowRewardedAd] = useState(false);

  const dailyTasks = [
    {
      id: "this-or-that",
      title: "This or That",
      description: "Quick vocabulary choices",
      icon: Play,
      color: "bg-blue-500",
      href: "/puzzle/this-that",
      completed: progress.thisOrThatCompleted,
    },
    {
      id: "chronology",
      title: "Chronology",
      description: "Order the sentence",
      icon: Clock,
      color: "bg-purple-500",
      href: "/puzzle/chronology",
      completed: progress.chronologyCompleted,
    },
    {
      id: "vocabulary",
      title: "Daily Vocab",
      description: "Learn new words",
      icon: Star,
      color: "bg-pink-500",
      href: "/vocab",
      completed: progress.vocabularyReviewed,
    },
  ];

  const completedCount = [progress.thisOrThatCompleted, progress.chronologyCompleted, progress.vocabularyReviewed].filter(Boolean).length;
  const progressPercent = (completedCount / 3) * 100;
  const { level, xpForNext, currentLevelXp } = getUserLevel();
  const xpPercent = (currentLevelXp / xpForNext) * 100;

  return (
    <div className="space-y-6 pb-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-br from-primary to-secondary text-white rounded-3xl p-6 shadow-soft relative overflow-hidden">
        <div className="relative z-10 flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold mb-1">Let's learn {currentLanguage}!</h1>
            <p className="text-white/80 font-medium text-sm">Level {level} Explorer</p>
          </div>
          <div className="bg-white/20 px-3 py-1.5 rounded-full flex items-center gap-1.5 backdrop-blur-sm border border-white/20">
            <Zap className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-bold text-sm">{progress.xp} XP</span>
          </div>
        </div>
        
        <div className="relative z-10 mt-6 bg-white/20 rounded-2xl p-4 backdrop-blur-sm border border-white/20">
          <div className="flex justify-between items-center mb-2">
            <span className="font-bold text-sm">Level {level} Progress</span>
            <span className="font-bold text-sm">{currentLevelXp} / {xpForNext}</span>
          </div>
          <div className="h-2 w-full bg-black/20 rounded-full overflow-hidden mb-4">
            <div 
              className="h-full bg-yellow-400 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${xpPercent}%` }}
            />
          </div>

          <div className="flex justify-between items-center mb-2">
            <span className="font-bold text-sm">Daily Goal</span>
            <span className="font-bold text-sm">{completedCount}/3</span>
          </div>
          <div className="h-3 w-full bg-black/20 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-black/10 rounded-full blur-xl" />
      </div>

      {/* Streak Freeze CTA (if not premium) */}
      {!profile.isPremium && (
        <div 
          onClick={() => setShowRewardedAd(true)}
          className="bg-blue-50 border border-blue-200 rounded-3xl p-4 flex items-center gap-4 cursor-pointer hover:bg-blue-100 transition-colors"
        >
          <div className="w-12 h-12 bg-blue-500/20 text-blue-600 rounded-full flex items-center justify-center shrink-0">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-blue-900">Protect Your Streak</h3>
            <p className="text-sm text-blue-800/70 font-medium">Watch an ad to get 1 Streak Freeze</p>
          </div>
          <div className="ml-auto bg-blue-600 text-white p-2 rounded-full shadow-sm">
            <Play className="w-4 h-4 fill-white" />
          </div>
        </div>
      )}

      {/* Daily Puzzles */}
      <div>
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          Today's Puzzles
        </h2>
        
        <div className="space-y-4">
          {dailyTasks.map((task, i) => (
            <Link 
              key={task.id} 
              href={task.href}
              data-testid={`card-task-${task.id}`}
              className={cn(
                "block bg-white rounded-3xl p-4 shadow-sm border border-border/50 transition-all hover:shadow-md hover:scale-[1.02]",
                task.completed && "opacity-75"
              )}
            >
              <div className="flex items-center gap-4">
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-inner", task.color)}>
                  <task.icon className="w-6 h-6" />
                </div>
                
                <div className="flex-1">
                  <h3 className="font-bold text-lg leading-tight">{task.title}</h3>
                  <p className="text-sm text-muted-foreground font-medium">{task.description}</p>
                </div>

                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
                  task.completed ? "bg-green-100 text-green-600" : "bg-muted text-muted-foreground"
                )}>
                  {task.completed ? (
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  ) : (
                    <ArrowRight className="w-5 h-5" />
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
      
      <BannerAd />
      
      {/* Continue Learning */}
      <div className="bg-orange-50 border border-orange-100 rounded-3xl p-5 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-24 h-24 bg-orange-500/10 rounded-full blur-xl" />
        <h3 className="font-bold text-orange-800 mb-1">Weekly Challenge</h3>
        <p className="text-sm text-orange-700/80 mb-4 font-medium">Complete 5 chronology puzzles this week!</p>
        <div className="flex gap-2">
          {[1,2,3,4,5].map(i => (
            <div key={i} className={cn(
              "h-2 flex-1 rounded-full",
              i <= 2 ? "bg-orange-500" : "bg-orange-200"
            )} />
          ))}
        </div>
      </div>
      {showRewardedAd && (
        <RewardedAd 
          onReward={() => {
            addStreakFreeze();
            setShowRewardedAd(false);
          }} 
          onCancel={() => setShowRewardedAd(false)} 
        />
      )}
    </div>
  );
}