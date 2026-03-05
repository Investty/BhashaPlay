import { useState, useEffect } from "react";
import { useAppStore } from "@/lib/store";
import { useLocation } from "wouter";
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getThisThatData } from "@/lib/mockData";
import InterstitialAd from "@/components/layout/InterstitialAd";
import BannerAd from "@/components/layout/BannerAd";

export default function ThisThatPuzzle() {
  const { currentLanguage, markCompleted, progress, updateProgress, profile, daySeed, getLearningLevel } = useAppStore();
  const [, setLocation] = useLocation();
  const [currentIndex, setCurrentIndex] = useState(progress.currentThisThatIndex || 0);
  const [selected, setSelected] = useState<"A" | "B" | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [showAd, setShowAd] = useState(false);

  // Generate 5 items daily based on language and level
  const questions = getThisThatData(currentLanguage, getLearningLevel(), daySeed);
  const question = questions[currentIndex];
  const isFinished = currentIndex >= questions.length;

  useEffect(() => {
    if (isFinished && !profile.isPremium) {
      setShowAd(true);
    }
  }, [isFinished, profile.isPremium]);

  const handleSelect = (option: "A" | "B") => {
    if (selected) return;
    setSelected(option);
    setShowResult(true);
    
    if (option === question.answer) {
      setScore(s => s + 1);
    }

    setTimeout(() => {
      if (currentIndex === questions.length - 1) {
        setCurrentIndex(c => {
          updateProgress({ currentThisThatIndex: c + 1 });
          return c + 1;
        });
        markCompleted("thisOrThatCompleted");
      } else {
        setCurrentIndex(c => {
          updateProgress({ currentThisThatIndex: c + 1 });
          return c + 1;
        });
        setSelected(null);
        setShowResult(false);
      }
    }, 1500);
  };

  if (isFinished) {
    if (showAd) {
      return <InterstitialAd onComplete={() => setShowAd(false)} />;
    }
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
        <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-4 animate-bounce">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h2 className="text-3xl font-bold font-heading">Great Job!</h2>
        <p className="text-muted-foreground text-lg font-medium">You scored {score} out of {questions.length}</p>
        <Button 
          className="w-full max-w-xs h-14 rounded-2xl text-lg font-bold shadow-soft"
          onClick={() => setLocation("/")}
        >
          Back to Dashboard
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-300">
      <div className="flex items-center justify-between mb-8">
        <button onClick={() => setLocation("/")} className="p-2 bg-white rounded-full shadow-sm">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="bg-primary/10 text-primary px-4 py-1.5 rounded-full font-bold text-sm">
          {currentIndex + 1} / {questions.length}
        </div>
      </div>

      <div className="text-center space-y-2">
        <p className="text-muted-foreground font-bold uppercase tracking-wider text-sm">Translate</p>
        <h1 className="text-5xl font-heading font-black text-primary drop-shadow-sm">
          "{question.english}"
        </h1>
      </div>

      <div className="grid gap-4 mt-12">
        <button
          disabled={!!selected}
          onClick={() => handleSelect("A")}
          className={`
            relative overflow-hidden p-6 rounded-3xl text-2xl font-bold transition-all duration-300 transform
            ${selected === "A" && showResult 
                ? question.answer === "A" 
                  ? "bg-green-500 text-white scale-[1.02] shadow-lg shadow-green-500/30" 
                  : "bg-red-500 text-white scale-[0.98]"
                : "bg-white text-foreground shadow-soft hover:shadow-md hover:scale-[1.02] border-2 border-border/50"
            }
          `}
        >
          {question.optionA}
          {selected === "A" && showResult && (
            <div className="absolute right-6 top-1/2 -translate-y-1/2">
              {question.answer === "A" ? <CheckCircle2 className="w-8 h-8" /> : <XCircle className="w-8 h-8" />}
            </div>
          )}
        </button>

        <button
          disabled={!!selected}
          onClick={() => handleSelect("B")}
          className={`
            relative overflow-hidden p-6 rounded-3xl text-2xl font-bold transition-all duration-300 transform
            ${selected === "B" && showResult 
                ? question.answer === "B" 
                  ? "bg-green-500 text-white scale-[1.02] shadow-lg shadow-green-500/30" 
                  : "bg-red-500 text-white scale-[0.98]"
                : "bg-white text-foreground shadow-soft hover:shadow-md hover:scale-[1.02] border-2 border-border/50"
            }
          `}
        >
          {question.optionB}
          {selected === "B" && showResult && (
            <div className="absolute right-6 top-1/2 -translate-y-1/2">
              {question.answer === "B" ? <CheckCircle2 className="w-8 h-8" /> : <XCircle className="w-8 h-8" />}
            </div>
          )}
        </button>
      </div>

      <div className="mt-8">
        <BannerAd />
      </div>
    </div>
  );
}