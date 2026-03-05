import { useState, useEffect } from "react";
import { useAppStore, LearningLevel } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { User, Trophy, Globe, Bell } from "lucide-react";
import { useLocation } from "wouter";
import { Crown, Star } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";

export default function Profile() {
  const { profile, updateProfile, getLearningLevel, currentLanguage, setLanguage } = useAppStore();
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState(profile);
  const [isSaved, setIsSaved] = useState(false);

  const languages = ["Hindi", "Marathi", "Gujarati"] as const;

  useEffect(() => {
    setFormData(profile);
  }, [profile]);

  const isFormValid = formData.fullName.trim() !== "" && formData.age.trim() !== "" && formData.proficientLanguages.trim() !== "";

  const handleChange = (
    field: keyof typeof profile,
    value: string | boolean,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setIsSaved(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Auto toggle isPremium based on plan
    const isPremium =
      formData.subscriptionPlan === "ad-free" ||
      formData.subscriptionPlan === "monthly" ||
      formData.subscriptionPlan === "yearly";
    updateProfile({ ...formData, isPremium });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="space-y-6 pb-20 animate-in fade-in zoom-in-95 duration-300">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
          <User className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold font-heading">Your Profile</h1>
          <p className="text-muted-foreground text-sm font-medium">
            Customize your learning journey
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-soft border border-border/50 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />

        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          <div className="space-y-2">
            <Label htmlFor="fullName" className="font-bold text-foreground">
              Full Name
            </Label>
            <Input
              id="fullName"
              placeholder="e.g. Rahul Sharma"
              className="rounded-xl h-12 border-border/50 bg-muted/20"
              value={formData.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="age" className="font-bold text-foreground">
                Age
              </Label>
              <Input
                id="age"
                type="number"
                placeholder="e.g. 25"
                className="rounded-xl h-12 border-border/50 bg-muted/20"
                value={formData.age}
                onChange={(e) => handleChange("age", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="nationality"
                className="font-bold text-foreground"
              >
                Nationality
              </Label>
              <Input
                id="nationality"
                placeholder="e.g. Indian"
                className="rounded-xl h-12 border-border/50 bg-muted/20"
                value={formData.nationality}
                onChange={(e) => handleChange("nationality", e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="proficientLanguages"
              className="font-bold text-foreground flex items-center gap-2"
            >
              <Globe className="w-4 h-4 text-primary" />
              Known Languages
            </Label>
            <Input
              id="proficientLanguages"
              placeholder="e.g. English, Spanish"
              className="rounded-xl h-12 border-border/50 bg-muted/20"
              value={formData.proficientLanguages}
              onChange={(e) =>
                handleChange("proficientLanguages", e.target.value)
              }
            />
            <p className="text-xs text-muted-foreground ml-1">
              Languages you already speak fluently.
            </p>
          </div>

          <div className="space-y-2 pt-2 border-t border-border/50">
            <Label className="font-bold text-foreground flex items-center gap-2 mb-3 mt-4">
              <Globe className="w-4 h-4 text-primary" />
              Target Language
            </Label>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full h-12 justify-between rounded-xl border-border/50 bg-white shadow-sm font-bold text-base">
                  {currentLanguage}
                  <ChevronDown className="w-4 h-4 ml-1 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-[--radix-dropdown-menu-trigger-width] rounded-2xl p-2">
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className="rounded-xl font-bold cursor-pointer h-10"
                  >
                    {lang}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <p className="text-xs text-muted-foreground ml-1 mt-1">
              Switching languages starts a new journey while saving your other progress.
            </p>
          </div>

          <div className="space-y-2 pt-2 border-t border-border/50 mt-4">
            <Label className="font-bold text-foreground flex items-center gap-2 mb-3 mt-4">
              <Trophy className="w-4 h-4 text-orange-500" />
              Learning Level
            </Label>
            
            <div className="bg-primary/10 rounded-2xl p-4 flex items-center justify-between border-2 border-primary/20">
              <div>
                <p className="font-bold text-primary">{getLearningLevel()}</p>
                <p className="text-xs text-muted-foreground mt-0.5">Automatically updates based on your XP.</p>
              </div>
              <Trophy className="w-6 h-6 text-primary/50" />
            </div>
          </div>

          <div className="hidden space-y-2 pt-4 border-t border-border/50">
            <Label className="font-bold text-foreground flex items-center gap-2 mb-3">
              <Crown className="w-4 h-4 text-yellow-500" />
              Subscription Plan
            </Label>
            <div className="space-y-3">
              {[
                {
                  id: "free",
                  title: "Free Tier",
                  price: "₹0",
                  desc: "Basic access with ads",
                },
                {
                  id: "ad-free",
                  title: "Ad-Free",
                  price: "₹119/yr",
                  desc: "No ads, limited features",
                },
                {
                  id: "monthly",
                  title: "Premium Monthly",
                  price: "₹39/mo",
                  desc: "Full access, no ads",
                },
                {
                  id: "yearly",
                  title: "Premium Yearly",
                  price: "₹300/yr",
                  desc: "Best value, full access",
                },
              ].map((plan) => (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => handleChange("subscriptionPlan", plan.id)}
                  className={`
                    w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all text-left
                    ${
                      formData.subscriptionPlan === plan.id
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border/50 bg-white hover:border-primary/30"
                    }
                  `}
                >
                  <div>
                    <h3
                      className={`font-bold ${formData.subscriptionPlan === plan.id ? "text-primary" : "text-foreground"}`}
                    >
                      {plan.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {plan.desc}
                    </p>
                  </div>
                  <div
                    className={`font-bold ${formData.subscriptionPlan === plan.id ? "text-primary" : "text-foreground"}`}
                  >
                    {plan.price}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-border/50">
            <div className="space-y-0.5">
              <Label className="font-bold text-foreground flex items-center gap-2">
                <Bell className="w-4 h-4 text-primary" />
                Daily Reminders
              </Label>
              <p className="text-xs text-muted-foreground">
                Receive a daily prompt to complete your goal.
              </p>
            </div>
            <Switch
              checked={formData.remindersEnabled}
              onCheckedChange={(checked) =>
                handleChange("remindersEnabled", checked)
              }
            />
          </div>

          <div className="hidden flex items-center justify-between pt-4 border-t border-border/50">
            <div className="space-y-0.5">
              <Label className="font-bold text-foreground flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                Premium Status (Mock)
              </Label>
              <p className="text-xs text-muted-foreground">
                Automatically set by subscription plan.
              </p>
            </div>
            <Switch checked={formData.isPremium} disabled />
          </div>

          <Button
            type="submit"
            disabled={!isFormValid}
            className={`w-full h-14 rounded-2xl text-lg font-bold shadow-soft-hover mt-6 ${!isFormValid ? 'opacity-50 cursor-not-allowed' : ''}`}
            variant={isSaved ? "secondary" : "default"}
          >
            {isSaved ? "Saved!" : "Save Profile"}
          </Button>
        </form>
      </div>
    </div>
  );
}
