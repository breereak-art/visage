import { useState } from "react";
import { useTheme, StylePref, ThemeMode } from "@/contexts/ThemeContext";
import { Sun, Moon, Sparkles, Pencil, Check } from "lucide-react";

export const ThemeOnboarding = () => {
  const { hasChosen, setBoth } = useTheme();
  const [style, setStyle] = useState<StylePref>("aura");
  const [mode, setMode] = useState<ThemeMode>("dark");
  const [confirming, setConfirming] = useState(false);

  if (hasChosen) return null;

  const handleConfirm = () => {
    setConfirming(true);
    setTimeout(() => setBoth(style, mode), 300);
  };

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-xl flex items-center justify-center p-4 animate-in fade-in duration-500">
      <div className="max-w-2xl w-full bg-card/60 backdrop-blur-2xl border border-border/40 rounded-3xl p-6 md:p-10 shadow-2xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs tracking-widest uppercase mb-4">
            <Sparkles className="w-3 h-3" />
            Welcome
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-2">Make it yours.</h2>
          <p className="text-muted-foreground text-sm md:text-base">Pick a style and mood. You can change it anytime.</p>
        </div>

        <div className="mb-8">
          <label className="text-xs uppercase tracking-widest text-muted-foreground mb-3 block">Style</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setStyle("aura")}
              className={`group relative p-5 rounded-2xl border text-left transition-all ${
                style === "aura" ? "border-accent bg-accent/5" : "border-border/40 hover:border-border"
              }`}
            >
              {style === "aura" && <Check className="absolute top-3 right-3 w-4 h-4 text-accent" />}
              <Sparkles className="w-5 h-5 mb-3 text-accent" />
              <div className="font-medium mb-1">Aura</div>
              <div className="text-xs text-muted-foreground">Minimal, premium, editorial</div>
            </button>
            <button
              onClick={() => setStyle("doodle")}
              className={`group relative p-5 rounded-2xl border text-left transition-all ${
                style === "doodle" ? "border-accent bg-accent/5" : "border-border/40 hover:border-border"
              }`}
            >
              {style === "doodle" && <Check className="absolute top-3 right-3 w-4 h-4 text-accent" />}
              <Pencil className="w-5 h-5 mb-3 text-accent" />
              <div className="font-medium mb-1">Doodle</div>
              <div className="text-xs text-muted-foreground">Hand-drawn, playful, warm</div>
            </button>
          </div>
        </div>

        <div className="mb-8">
          <label className="text-xs uppercase tracking-widest text-muted-foreground mb-3 block">Appearance</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setMode("light")}
              className={`group relative p-5 rounded-2xl border text-left transition-all ${
                mode === "light" ? "border-accent bg-accent/5" : "border-border/40 hover:border-border"
              }`}
            >
              {mode === "light" && <Check className="absolute top-3 right-3 w-4 h-4 text-accent" />}
              <Sun className="w-5 h-5 mb-3 text-accent" />
              <div className="font-medium mb-1">Light</div>
              <div className="text-xs text-muted-foreground">Crisp, daylight</div>
            </button>
            <button
              onClick={() => setMode("dark")}
              className={`group relative p-5 rounded-2xl border text-left transition-all ${
                mode === "dark" ? "border-accent bg-accent/5" : "border-border/40 hover:border-border"
              }`}
            >
              {mode === "dark" && <Check className="absolute top-3 right-3 w-4 h-4 text-accent" />}
              <Moon className="w-5 h-5 mb-3 text-accent" />
              <div className="font-medium mb-1">Dark</div>
              <div className="text-xs text-muted-foreground">Quiet, focused</div>
            </button>
          </div>
        </div>

        <button
          onClick={handleConfirm}
          disabled={confirming}
          className="w-full py-3.5 rounded-xl bg-accent text-accent-foreground font-medium tracking-tight hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {confirming ? "Setting up..." : "Enter dashboard"}
        </button>
      </div>
    </div>
  );
};
