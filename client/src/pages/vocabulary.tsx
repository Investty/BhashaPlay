import { useState } from "react";
import { useAppStore } from "@/lib/store";
import { useLocation } from "wouter";
import { ArrowLeft, Volume2, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getVocabData } from "@/lib/mockData";
import BannerAd from "@/components/layout/BannerAd";

export default function Vocabulary() {
  const { currentLanguage, markCompleted, profile, daySeed, getLearningLevel } = useAppStore();
  const [, setLocation] = useLocation();
  
  const level = getLearningLevel();
  const vocabList = getVocabData(currentLanguage, level, daySeed);

  const handleFinish = () => {
    markCompleted("vocabularyReviewed");
    setLocation("/");
  };

  const playAudio = (text: string, lang: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      const langCode = lang === "Hindi" ? "hi-IN" : lang === "Marathi" ? "mr-IN" : "gu-IN";
      utterance.lang = langCode;
      window.speechSynthesis.speak(utterance);
    } else {
      alert("Text-to-speech not supported in this browser.");
    }
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between mb-2">
        <button onClick={() => setLocation("/")} className="p-2 bg-white rounded-full shadow-sm">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="font-heading font-bold text-xl text-primary">Daily Vocab ({currentLanguage})</h1>
        <div className="w-10"></div> {/* Spacer */}
      </div>

      <div className="bg-primary/5 p-3 rounded-2xl flex justify-between items-center text-primary font-bold">
        <span>Current Level:</span>
        <span className="bg-white px-3 py-1 rounded-xl shadow-sm">{level}</span>
      </div>
      
      <p className="text-sm text-muted-foreground text-center font-bold">5 Words for Today</p>

      <div className="space-y-4">
        {vocabList.map((item, idx) => (
          <div key={idx} className="bg-white rounded-3xl p-5 shadow-soft border border-border/50 animate-in fade-in slide-in-from-bottom-4" style={{ animationDelay: `${(idx % 5) * 100}ms` }}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">{item.word}</h3>
                <h2 className="text-2xl font-heading font-bold text-foreground">{item.translation}</h2>
              </div>
              <button 
                onClick={() => playAudio(item.translation.split(" (")[0], currentLanguage)}
                className="p-2 bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition-colors shrink-0"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
            
            <div className="bg-muted/30 rounded-2xl p-4 border border-border/30 relative">
              <p className="text-sm font-medium text-foreground pr-8">"{item.example}"</p>
              <button 
                onClick={() => playAudio(item.example.split(" (")[0], currentLanguage)}
                className="absolute right-3 top-3 p-1.5 text-muted-foreground hover:text-primary transition-colors"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-4">
        <Button 
          className="w-full h-14 rounded-2xl text-lg font-bold shadow-soft-hover gap-2"
          onClick={handleFinish}
        >
          <CheckCircle className="w-5 h-5" />
          Mark as Learned
        </Button>
      </div>
      <BannerAd />
    </div>
  );
}