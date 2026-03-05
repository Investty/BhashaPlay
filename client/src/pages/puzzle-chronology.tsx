import { useState, useEffect, useMemo } from "react";
import { useAppStore } from "@/lib/store";
import { useLocation } from "wouter";
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getChronologyData } from "@/lib/mockData";
import InterstitialAd from "@/components/layout/InterstitialAd";
import BannerAd from "@/components/layout/BannerAd";

export default function ChronologyPuzzle() {
  const { currentLanguage, markCompleted, progress, updateProgress, profile, daySeed, getLearningLevel } =
    useAppStore();
  const [, setLocation] = useLocation();
  const [currentIndex, setCurrentIndex] = useState(progress.currentChronologyIndex || 0);

  const questions = useMemo(
    () => getChronologyData(currentLanguage, getLearningLevel(), daySeed),
    [currentLanguage, getLearningLevel, daySeed],
  );

  const isFinished = currentIndex >= questions.length;
  const data = questions[currentIndex] ?? null;

  const [shuffledWords, setShuffledWords] = useState<typeof data.words>([]);
  const [selectedWords, setSelectedWords] = useState<number[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [showAd, setShowAd] = useState(false);

  useEffect(() => {
    if (!data) return;

    const shuffled = [...data.words].sort(() => Math.random() - 0.5);
    setShuffledWords(shuffled);
    setSelectedWords([]); // reset when new question loads
    setError(false);
  }, [currentIndex]);

  useEffect(() => {
    if (isFinished && !profile.isPremium) {
      setShowAd(true);
    }
  }, [isFinished, profile.isPremium]);

  // Safely handle when finished
  if (isFinished) {
    if (showAd) {
      return <InterstitialAd onComplete={() => setShowAd(false)} />;
    }
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
        <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-4 animate-bounce">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h2 className="text-3xl font-bold font-heading">Perfect Order!</h2>
        <p className="text-muted-foreground text-lg font-medium">
          You completed all 5 sentences.
        </p>
        <Button
          className="w-full max-w-xs h-14 rounded-2xl text-lg font-bold shadow-soft mt-8"
          onClick={() => setLocation("/")}
        >
          Back to Dashboard
        </Button>
      </div>
    );
  }

  const availableWords = shuffledWords.filter(
    (w) => !selectedWords.includes(w.id),
  );

  const handleSelect = (id: number) => {
    setError(false);
    setSelectedWords((prev) => [...prev, id]);
  };

  const handleRemove = (id: number) => {
    setSelectedWords((prev) => prev.filter((wordId) => wordId !== id));
    setError(false);
  };

  const checkAnswer = () => {
    const isCorrect =
      selectedWords.length === data.correctOrder.length &&
      selectedWords.every((val, index) => val === data.correctOrder[index]);

    if (isCorrect) {
      if (currentIndex === questions.length - 1) {
        setIsSuccess(true);
        markCompleted("chronologyCompleted");
        setCurrentIndex((c) => {
          updateProgress({ currentChronologyIndex: c + 1 });
          return c + 1;
        });
      } else {
        // Next sentence
        setSelectedWords([]);
        setCurrentIndex((c) => {
          updateProgress({ currentChronologyIndex: c + 1 });
          return c + 1;
        });
      }
    } else {
      setError(true);
    }
  };

  const handleTryAgain = () => {
    setError(false);
    setSelectedWords([]);
  };

  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-300">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => setLocation("/")}
          className="p-2 bg-white rounded-full shadow-sm"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="bg-purple-100 text-purple-600 px-4 py-1.5 rounded-full font-bold text-sm">
          {currentIndex + 1} / {questions.length}
        </div>
      </div>

      <div className="text-center space-y-2">
        <p className="text-muted-foreground font-bold uppercase tracking-wider text-sm">
          Form this sentence
        </p>
        <h1 className="text-3xl font-heading font-black text-foreground drop-shadow-sm">
          "{data.english}"
        </h1>
      </div>

      {/* Answer Area */}
      <div
        className={`
        min-h-[120px] bg-white rounded-3xl p-4 shadow-inner border-2 border-dashed 
        flex flex-wrap gap-2 content-start transition-colors duration-300
        ${error ? "border-red-400 bg-red-50" : "border-border"}
      `}
      >
        {selectedWords.length === 0 && (
          <p className="text-muted-foreground/50 w-full text-center mt-6 font-bold">
            Tap words to build sentence
          </p>
        )}
        {selectedWords.map((id) => {
          const word = data.words.find((w) => w.id === id);
          return (
            <button
              key={id}
              onClick={() => !error && handleRemove(id)}
              className={`px-4 py-3 rounded-2xl font-bold text-lg shadow-soft animate-in zoom-in duration-200 ${error ? "bg-red-500 text-white cursor-not-allowed" : "bg-primary text-white"}`}
              disabled={error}
            >
              {word?.text}
            </button>
          );
        })}
      </div>

      {error && (
        <div className="flex flex-col items-center gap-4 animate-in slide-in-from-bottom-2">
          <div className="flex items-center gap-2 text-red-500 font-bold text-lg">
            <XCircle className="w-6 h-6" />
            <span>Wrong answer</span>
          </div>
          <Button
            variant="destructive"
            className="rounded-2xl font-bold shadow-soft h-12 px-8"
            onClick={handleTryAgain}
          >
            Try Again
          </Button>
        </div>
      )}

      {!error && (
        <>
          {/* Available Words */}
          <div className="flex flex-wrap justify-center gap-3">
            {availableWords.map((word) => (
              <button
                key={word.id}
                onClick={() => handleSelect(word.id)}
                className="bg-white px-4 py-3 rounded-2xl font-bold text-lg text-foreground shadow-soft border border-border/50 hover:scale-105 active:scale-95 transition-transform"
              >
                {word.text}
              </button>
            ))}
          </div>

          <div className="pt-8">
            <Button
              className="w-full h-14 rounded-2xl text-lg font-bold shadow-soft-hover"
              disabled={selectedWords.length !== data.words.length}
              onClick={checkAnswer}
            >
              Check Answer
            </Button>
          </div>
        </>
      )}

      <div className="mt-8">
        <BannerAd />
      </div>
    </div>
  );
}
