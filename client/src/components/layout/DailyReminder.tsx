import { useEffect } from "react";
import { useAppStore } from "@/lib/store";
import { toast } from "@/hooks/use-toast";

export default function DailyReminder() {
  const { profile, currentLanguage, getLearningLevel, progress } = useAppStore();

  useEffect(() => {
    // Only check once per session
    const hasShownReminder = sessionStorage.getItem("bhashaplay_reminder_shown");
    
    if (!hasShownReminder && profile.remindersEnabled) {
      // Check if they need to complete tasks today
      const needsToComplete = !progress.thisOrThatCompleted || !progress.chronologyCompleted || !progress.vocabularyReviewed;
      
      if (needsToComplete) {
        const level = getLearningLevel();
        const levelText = level === "Beginner" ? "getting started" : level === "Intermediate" ? "making progress" : "mastering";
        
        // Use a slight delay so it doesn't appear right on top of AppOpenAd
        const timer = setTimeout(() => {
          toast({
            title: `Time for your daily ${currentLanguage} lesson! 🎯`,
            description: `You're ${levelText} with your ${currentLanguage} skills. Keep your ${progress.streak} day streak alive!`,
            duration: 8000, // Show for 8 seconds
          });
          sessionStorage.setItem("bhashaplay_reminder_shown", "true");
        }, 5000); // Wait 5 seconds after load
        
        return () => clearTimeout(timer);
      }
    }
  }, [profile.remindersEnabled, currentLanguage, getLearningLevel, progress]);

  return null; // This component just handles logic and triggers toasts
}
