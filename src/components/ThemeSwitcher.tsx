import { useTheme } from "@/contexts/ThemeContext";
import { Sun, Moon, Sparkles, Pencil } from "lucide-react";

export const ThemeSwitcher = () => {
  const { style, mode, setStyle, setMode } = useTheme();

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center bg-muted/50 backdrop-blur-md rounded-full p-1 border border-border/40">
        <button
          onClick={() => setStyle("aura")}
          className={`px-2.5 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
            style === "aura" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
          aria-label="Aura style"
        >
          <Sparkles className="w-3 h-3" />
          <span className="hidden sm:inline">Aura</span>
        </button>
        <button
          onClick={() => setStyle("doodle")}
          className={`px-2.5 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
            style === "doodle" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
          aria-label="Doodle style"
        >
          <Pencil className="w-3 h-3" />
          <span className="hidden sm:inline">Doodle</span>
        </button>
      </div>
      <button
        onClick={() => setMode(mode === "dark" ? "light" : "dark")}
        className="p-2 rounded-full bg-muted/50 backdrop-blur-md border border-border/40 hover:bg-muted transition-colors"
        aria-label="Toggle dark mode"
      >
        {mode === "dark" ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
};
