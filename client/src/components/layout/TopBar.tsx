import { useAppStore } from "@/lib/store";
import { Flame, Menu, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function TopBar() {
  const {
    currentLanguage,
    setLanguage,
    progress,
    allProgress, // <-- ADD THIS
    pendingLanguage,
    confirmLanguageChange,
    cancelLanguageChange,
  } = useAppStore();

  const [location] = useLocation();

  const languages = ["Hindi", "Marathi", "Gujarati"] as const;

  // Don't show interactive language selector on puzzle/vocab screens
  const isGameScreen =
    location.includes("/puzzle/") || location.includes("/vocab");

  return (
    <>
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center text-white font-heading font-bold shadow-soft">
            BP
          </div>
        </div>

        <div className="flex items-center gap-3">
          {isGameScreen ? (
            <div className="rounded-full bg-muted/50 text-muted-foreground font-bold px-4 py-2 text-sm shadow-sm border border-border/50">
              {currentLanguage}
            </div>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="rounded-full bg-white shadow-sm border-border/50 font-bold px-4 hover:bg-muted/50"
                  data-testid="select-language"
                >
                  {currentLanguage}
                  <ChevronDown className="w-4 h-4 ml-1 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="rounded-2xl p-2">
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className="rounded-xl font-bold cursor-pointer"
                    data-testid={`option-language-${lang.toLowerCase()}`}
                  >
                    {lang}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          <div
            className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full shadow-sm border border-border/50 font-bold text-orange-500"
            data-testid="text-streak"
          >
            <Flame
              className={`w-5 h-5 ${(progress.streakFreezes || 0) > 0 ? "fill-blue-500 text-blue-500" : "fill-orange-500 text-orange-500"}`}
            />
            <span
              className={
                (progress.streakFreezes || 0) > 0 ? "text-blue-500" : ""
              }
            >
              {progress.streak}
            </span>
            {(progress.streakFreezes || 0) > 0 && (
              <span
                className="text-[10px] bg-blue-100 text-blue-700 px-1.5 rounded-full ml-1"
                title={`${progress.streakFreezes} Streak Freeze(s) Active`}
              >
                ❄️ {progress.streakFreezes}
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Language Change Confirmation Modal */}
      {pendingLanguage && (
        <div className="fixed inset-0 z-[200] bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center p-6 animate-in fade-in zoom-in-95 duration-200">
          <div className="bg-white rounded-3xl p-6 shadow-soft w-full max-w-sm border border-border/50">
            <h2 className="text-xl font-bold font-heading mb-2">
              Switch Language?
            </h2>
            <p className="text-muted-foreground text-sm mb-6">
              You are switching to{" "}
              <span className="font-bold text-foreground">
                {pendingLanguage}
              </span>
              .
              <br />
              <br />
              {allProgress?.[pendingLanguage]?.roadmapProgress?.some(
                Boolean,
              ) ? (
                <>
                  Your progress for {pendingLanguage} will be resumed from where
                  you left off.
                </>
              ) : (
                <>Your new language will start from Day 1.</>
              )}
              <br />
              <br />
              Your progress for {currentLanguage} and other languages will be
              safely preserved.
            </p>
            <div className="space-y-3">
              <Button
                className="w-full h-12 rounded-2xl font-bold"
                onClick={confirmLanguageChange}
              >
                Confirm Switch
              </Button>
              <Button
                variant="ghost"
                className="w-full rounded-xl"
                onClick={cancelLanguageChange}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
