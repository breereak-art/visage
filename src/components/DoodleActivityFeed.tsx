import { useEffect, useState } from "react";

const EVENTS = [
  { icon: "🎨", text: "New sketch uploaded by Alice" },
  { icon: "🚀", text: "Deployment completed successfully" },
  { icon: "💬", text: "Bob left a comment on Dashboard" },
  { icon: "🐛", text: "Bug squashed in the login flow" },
  { icon: "⭐", text: "New 5-star review received!" },
  { icon: "📦", text: "Package v2.3.1 published" },
  { icon: "🎉", text: "100th user signed up today!" },
  { icon: "🔧", text: "Config updated by Charlie" },
];

type ActivityItem = (typeof EVENTS)[number] & { id: number };

const DoodleActivityFeed = () => {
  const [items, setItems] = useState<ActivityItem[]>(
    EVENTS.slice(0, 4).map((item, index) => ({ ...item, id: index }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      const random = EVENTS[Math.floor(Math.random() * EVENTS.length)];
      setItems((prev) => [{ ...random, id: Date.now() }, ...prev.slice(0, 4)]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="doodle-border doodle-border-coral bg-card p-5 animate-bounce-in" style={{ animationDelay: "0.2s" }}>
      <h3 className="text-lg font-bold text-foreground mb-4">✏️ Live Activity</h3>
      <div className="space-y-3">
        {items.map((item, i) => (
          <div
            key={item.id}
            className={`flex items-center gap-3 p-2 rounded-lg transition-all duration-300 ${i === 0 ? "bg-doodle-coral/10 animate-scribble-in" : "bg-muted/50"}`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="text-sm text-foreground">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoodleActivityFeed;
