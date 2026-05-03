import { Layers2, Sparkles, Workflow } from "lucide-react";

export const UserMenu = () => {
  return (
    <div className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-muted/50 backdrop-blur-md border border-border/40 text-xs font-medium">
      <Sparkles className="w-3.5 h-3.5" />
      <span className="hidden sm:inline">Dual-mode artifact</span>
      <span className="hidden md:inline text-muted-foreground">Aura + Doodle</span>
      <Workflow className="hidden md:block w-3.5 h-3.5 text-muted-foreground" />
      <Layers2 className="w-3.5 h-3.5 text-muted-foreground" />
    </div>
  );
};
