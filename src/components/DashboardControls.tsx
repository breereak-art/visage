import { Pause, Play } from "lucide-react";

export type TimeRange = "1h" | "24h" | "7d";

interface Props {
  paused: boolean;
  onTogglePause: () => void;
  range: TimeRange;
  onRangeChange: (r: TimeRange) => void;
  connected: boolean;
  eventCount: number;
}

export const DashboardControls = ({ paused, onTogglePause, range, onRangeChange, connected, eventCount }: Props) => {
  const ranges: TimeRange[] = ["1h", "24h", "7d"];
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground px-3 py-2 rounded-full glass">
        <span className={`w-1.5 h-1.5 rounded-full ${connected && !paused ? "bg-accent animate-pulse" : "bg-muted-foreground"}`} />
        <span className="tabular-nums">{eventCount} events</span>
      </div>

      <div className="flex items-center bg-muted/50 backdrop-blur-md rounded-full p-1 border border-border/40">
        {ranges.map((r) => (
          <button
            key={r}
            onClick={() => onRangeChange(r)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              range === r ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <button
        onClick={onTogglePause}
        className="p-2 rounded-full bg-muted/50 backdrop-blur-md border border-border/40 hover:bg-muted transition-colors"
        aria-label={paused ? "Resume stream" : "Pause stream"}
        title={paused ? "Resume" : "Pause"}
      >
        {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
};
