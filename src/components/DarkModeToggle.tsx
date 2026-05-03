import { DoodleStar } from "./DoodleSVGs";

interface DarkModeToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

const DarkModeToggle = ({ isDark, onToggle }: DarkModeToggleProps) => (
  <button
    onClick={onToggle}
    className="doodle-border relative w-16 h-9 transition-all duration-300 overflow-hidden group"
    style={{
      backgroundColor: isDark ? "hsl(230 25% 12%)" : "hsl(40 33% 92%)",
      borderColor: isDark ? "hsl(45 90% 60%)" : "hsl(220 15% 25%)",
      boxShadow: isDark
        ? "3px 3px 0px hsl(45 90% 60% / 0.3)"
        : "3px 3px 0px hsl(220 15% 25% / 0.3)",
    }}
    aria-label="Toggle dark mode"
  >
    {/* Stars visible in dark mode */}
    {isDark && (
      <>
        <DoodleStar className="absolute top-1 left-1 text-doodle-mustard opacity-80" size={8} />
        <DoodleStar className="absolute top-2 left-6 text-doodle-mustard opacity-60" size={6} />
        <DoodleStar className="absolute bottom-1 left-3 text-doodle-mustard opacity-50" size={5} />
      </>
    )}
    {/* Toggle knob */}
    <div
      className="absolute top-1 w-7 h-7 rounded-full transition-all duration-300 flex items-center justify-center text-sm font-bold"
      style={{
        left: isDark ? "calc(100% - 32px)" : "4px",
        backgroundColor: isDark ? "hsl(45 90% 60%)" : "hsl(45 90% 70%)",
        boxShadow: isDark
          ? "0 0 8px hsl(45 90% 60% / 0.5)"
          : "0 0 6px hsl(45 90% 70% / 0.4)",
      }}
    >
      {isDark ? "🌙" : "☀️"}
    </div>
  </button>
);

export default DarkModeToggle;
