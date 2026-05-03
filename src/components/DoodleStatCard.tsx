import { useEffect, useState } from "react";

interface DoodleStatCardProps {
  title: string;
  value: number;
  suffix?: string;
  icon: string;
  color: "coral" | "teal" | "mustard" | "lavender";
  delay?: number;
}

const colorMap = {
  coral: "doodle-border-coral",
  teal: "doodle-border-teal",
  mustard: "doodle-border-mustard",
  lavender: "doodle-border-lavender",
};

const bgMap = {
  coral: "bg-doodle-coral/10",
  teal: "bg-doodle-teal/10",
  mustard: "bg-doodle-mustard/10",
  lavender: "bg-doodle-lavender/10",
};

const DoodleStatCard = ({ title, value, suffix = "", icon, color, delay = 0 }: DoodleStatCardProps) => {
  const [displayed, setDisplayed] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  useEffect(() => {
    if (!visible) return;
    const start = 0;
    const end = value;
    const duration = 1200;
    const startTime = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayed(Math.round(start + (end - start) * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [value, visible]);

  if (!visible) return <div className="h-32" />;

  return (
    <div
      className={`doodle-border ${colorMap[color]} ${bgMap[color]} p-5 animate-scribble-in hover:animate-wobble transition-transform cursor-default`}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-bold uppercase tracking-wide text-muted-foreground">{title}</span>
        <span className="text-2xl animate-float">{icon}</span>
      </div>
      <div className="text-3xl font-bold text-foreground">
        {displayed.toLocaleString()}{suffix}
      </div>
    </div>
  );
};

export default DoodleStatCard;
