import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

type Language = "Hindi" | "Marathi" | "Gujarati";
export type LearningLevel = "Beginner" | "Intermediate" | "Advanced";

interface UserProfile {
  fullName: string;
  age: string;
  nationality: string;
  proficientLanguages: string;
  learningLevel: LearningLevel;
  remindersEnabled: boolean;
  isPremium: boolean;
  subscriptionPlan: "free" | "monthly" | "yearly" | "ad-free";
}

interface GameProgress {
  thisOrThatCompleted: boolean;
  chronologyCompleted: boolean;
  vocabularyReviewed: boolean;
  lastPlayedDate: string;
  xp: number;
  streak: number;
  streakFreezes: number;
  roadmapProgress: boolean[]; // 30 days
  currentChronologyIndex: number;
  currentThisThatIndex: number;
}

interface AppState {
  currentLanguage: Language;
  progress: GameProgress; // Progress for current language
  allProgress: Record<string, GameProgress>; // Keep track of all languages
  pendingLanguage: Language | null; // For the confirmation dialog
  profile: UserProfile;
  setLanguage: (lang: Language) => void;
  confirmLanguageChange: () => void;
  cancelLanguageChange: () => void;
  markCompleted: (
    game: keyof Omit<
      GameProgress,
      | "lastPlayedDate"
      | "xp"
      | "streak"
      | "roadmapProgress"
      | "streakFreezes"
      | "currentChronologyIndex"
      | "currentThisThatIndex"
    >,
  ) => void;
  updateProgress: (updates: Partial<GameProgress>) => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  addStreakFreeze: () => void;
  daySeed: number;
  getUserLevel: () => {
    level: number;
    xpForNext: number;
    currentLevelXp: number;
  };
  getLearningLevel: () => LearningLevel;
}

const getTodayString = () => new Date().toDateString();

const defaultProfile: UserProfile = {
  fullName: "",
  age: "",
  nationality: "",
  proficientLanguages: "",
  learningLevel: "Beginner",
  remindersEnabled: false,
  isPremium: false,
  subscriptionPlan: "free",
};

const defaultProgress: GameProgress = {
  thisOrThatCompleted: false,
  chronologyCompleted: false,
  vocabularyReviewed: false,
  lastPlayedDate: getTodayString(),
  xp: 0,
  streak: 0,
  streakFreezes: 0,
  roadmapProgress: Array(30).fill(false),
  currentChronologyIndex: 0,
  currentThisThatIndex: 0,
};

const defaultState: AppState = {
  currentLanguage: "Hindi",
  progress: defaultProgress,
  allProgress: { Hindi: defaultProgress },
  pendingLanguage: null,
  profile: defaultProfile,
  setLanguage: () => {},
  confirmLanguageChange: () => {},
  cancelLanguageChange: () => {},
  markCompleted: () => {},
  updateProgress: () => {},
  updateProfile: () => {},
  addStreakFreeze: () => {},
  daySeed: 0,
  getUserLevel: () => ({ level: 1, xpForNext: 100, currentLevelXp: 0 }),
  getLearningLevel: () => "Beginner",
};

const AppContext = createContext<AppState>(defaultState);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(() => {
    return (localStorage.getItem("bhashaplay_lang") as Language) || "Hindi";
  });

  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem("bhashaplay_profile");
    if (saved) {
      try {
        return { ...defaultProfile, ...JSON.parse(saved) };
      } catch {
        return defaultProfile;
      }
    }
    return defaultProfile;
  });

  const [allProgress, setAllProgress] = useState<Record<string, GameProgress>>(
    () => {
      const saved = localStorage.getItem("bhashaplay_all_progress");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          return { [currentLanguage]: defaultProgress };
        }
      }
      // Fallback migration: check if old progress exists and map it to current language
      const oldSaved = localStorage.getItem("bhashaplay_progress");
      if (oldSaved) {
        try {
          return { [currentLanguage]: JSON.parse(oldSaved) };
        } catch {
          return { [currentLanguage]: defaultProgress };
        }
      }
      return { [currentLanguage]: defaultProgress };
    },
  );

  const [pendingLanguage, setPendingLanguage] = useState<Language | null>(null);

  // Computed current progress
  const [progress, setProgress] = useState<GameProgress>(() => {
    const currentLangProgress = allProgress[currentLanguage] || defaultProgress;
    const today = getTodayString();
    const todayDate = new Date(today);

    try {
      const lastPlayedDate = new Date(currentLangProgress.lastPlayedDate);

      // Calculate difference in days
      const diffTime = Math.abs(todayDate.getTime() - lastPlayedDate.getTime());
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      let newStreak = currentLangProgress.streak || 0;
      let newStreakFreezes = currentLangProgress.streakFreezes || 0;
      let newRoadmap =
        currentLangProgress.roadmapProgress || Array(30).fill(false);

      if (diffDays > 1) {
        if (newStreakFreezes > 0) {
          newStreakFreezes -= 1;
          if (diffDays - 1 > newStreakFreezes) {
            newStreak = 0;
            newStreakFreezes = 0;
          } else {
            newStreakFreezes -= diffDays - 1;
          }
        } else {
          newStreak = 0;
        }
      }

      if (currentLangProgress.lastPlayedDate !== today) {
        return {
          ...currentLangProgress,
          thisOrThatCompleted: false,
          chronologyCompleted: false,
          vocabularyReviewed: false,
          currentChronologyIndex: 0,
          currentThisThatIndex: 0,
          lastPlayedDate: today,
          streak: newStreak,
          streakFreezes: newStreakFreezes,
          roadmapProgress: newRoadmap,
        };
      }

      return {
        ...defaultProgress,
        ...currentLangProgress,
        roadmapProgress: newRoadmap,
      };
    } catch {
      return { ...defaultProgress, lastPlayedDate: today };
    }
  });

  const dayOfYr = Math.floor(
    (new Date().getTime() -
      new Date(new Date().getFullYear(), 0, 0).getTime()) /
      1000 /
      60 /
      60 /
      24,
  );

  useEffect(() => {
    localStorage.setItem("bhashaplay_lang", currentLanguage);
  }, [currentLanguage]);

  useEffect(() => {
    localStorage.setItem(
      "bhashaplay_all_progress",
      JSON.stringify(allProgress),
    );
  }, [allProgress]);

  // Sync progress updates to allProgress
  useEffect(() => {
    setAllProgress((prev) => ({
      ...prev,
      [currentLanguage]: progress,
    }));
  }, [progress, currentLanguage]);

  useEffect(() => {
    localStorage.setItem("bhashaplay_profile", JSON.stringify(profile));
  }, [profile]);

  const setLanguage = (lang: Language) => {
    if (lang !== currentLanguage) {
      setPendingLanguage(lang);
    }
  };

  const confirmLanguageChange = () => {
    if (pendingLanguage) {
      setCurrentLanguage(pendingLanguage);

      // Load progress for new language, or create new if it doesn't exist
      const newProgress = allProgress[pendingLanguage] || {
        ...defaultProgress,
        lastPlayedDate: getTodayString(),
      };

      setProgress(newProgress);
      setPendingLanguage(null);
    }
  };

  const cancelLanguageChange = () => {
    setPendingLanguage(null);
  };

  const markCompleted = (
    game: keyof Omit<
      GameProgress,
      | "lastPlayedDate"
      | "xp"
      | "streak"
      | "roadmapProgress"
      | "streakFreezes"
      | "currentChronologyIndex"
      | "currentThisThatIndex"
    >,
  ) => {
    setProgress((prev) => {
      if (prev[game]) return prev; // Already completed today

      const newXp = prev.xp + 50; // 50 XP per activity
      let newStreak = prev.streak;
      let newRoadmap = [...prev.roadmapProgress];

      const willBeFullyCompleted =
        (game === "thisOrThatCompleted" || prev.thisOrThatCompleted) &&
        (game === "chronologyCompleted" || prev.chronologyCompleted) &&
        (game === "vocabularyReviewed" || prev.vocabularyReviewed);

      if (
        willBeFullyCompleted &&
        !(
          prev.thisOrThatCompleted &&
          prev.chronologyCompleted &&
          prev.vocabularyReviewed
        )
      ) {
        // Daily goal met just now
        newStreak += 1;

        // Find first incomplete day in roadmap and mark it
        const firstIncompleteIdx = newRoadmap.findIndex((d) => !d);
        if (firstIncompleteIdx !== -1) {
          newRoadmap[firstIncompleteIdx] = true;
        }
      }

      return {
        ...prev,
        [game]: true,
        xp: newXp,
        streak: newStreak,
        roadmapProgress: newRoadmap,
      };
    });
  };

  const updateProgress = (updates: Partial<GameProgress>) => {
    setProgress((prev) => ({ ...prev, ...updates }));
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  };

  const addStreakFreeze = () => {
    setProgress((prev) => ({
      ...prev,
      streakFreezes: (prev.streakFreezes || 0) + 1,
    }));
  };

  const getUserLevel = () => {
    const xp = progress.xp;
    // Level formula: Level 1 (0-100), Level 2 (100-300), Level 3 (300-600)...
    let level = 1;
    let required = 100;
    let totalRequired = 100;
    let prevTotal = 0;

    while (xp >= totalRequired) {
      level++;
      prevTotal = totalRequired;
      required += 100; // Increment required by 100 each level
      totalRequired += required;
    }

    return {
      level,
      xpForNext: totalRequired - prevTotal,
      currentLevelXp: xp - prevTotal,
    };
  };

  const getLearningLevel = (): LearningLevel => {
    const { level } = getUserLevel();
    if (level < 3) return "Beginner";
    if (level < 6) return "Intermediate";
    return "Advanced";
  };

  return (
    <AppContext.Provider
      value={{
        currentLanguage,
        progress,
        allProgress,
        pendingLanguage,
        profile,
        setLanguage,
        confirmLanguageChange,
        cancelLanguageChange,
        markCompleted,
        updateProgress,
        updateProfile,
        addStreakFreeze,
        daySeed: dayOfYr,
        getUserLevel,
        getLearningLevel,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppStore() {
  return useContext(AppContext);
}
