import { useState } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { useRealtimeDashboard } from "@/hooks/useRealtimeDashboard";
import { ThemeOnboarding } from "@/components/ThemeOnboarding";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { UserMenu } from "@/components/UserMenu";
import { DashboardControls, TimeRange } from "@/components/DashboardControls";

// Doodle pieces
import DoodleStatCard from "@/components/DoodleStatCard";
import DoodleLineChart from "@/components/DoodleLineChart";
import DoodleBarChart from "@/components/DoodleBarChart";
import DoodlePieChart from "@/components/DoodlePieChart";
import DoodleActivityFeed from "@/components/DoodleActivityFeed";
import {
  SquigglyLine, DoodleStar, DoodleCircle, DoodleSpiral, DoodleZigzag, DoodleCross, DoodleHeart,
} from "@/components/DoodleSVGs";

// Aura pieces
import { AuraStatCard } from "@/components/aura/AuraStatCard";
import { AuraAreaChart } from "@/components/aura/AuraAreaChart";
import { AuraBarChart } from "@/components/aura/AuraBarChart";
import { AuraPieChart } from "@/components/aura/AuraPieChart";
import { AuraActivityFeed } from "@/components/aura/AuraActivityFeed";

const Index = () => {
  const { style } = useTheme();
  const [paused, setPaused] = useState(false);
  const [range, setRange] = useState<TimeRange>("24h");
  const { metrics, connected, eventCount } = useRealtimeDashboard({ range, paused });

  const controls = (
    <DashboardControls
      paused={paused}
      onTogglePause={() => setPaused((p) => !p)}
      range={range}
      onRangeChange={setRange}
      connected={connected}
      eventCount={eventCount}
    />
  );

  if (style === "aura") {
    return (
      <>
        <ThemeOnboarding />
        <div className="min-h-screen bg-background text-foreground">
          {/* Soft amber glow background */}
          <div className="fixed inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-accent/10 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-accent/5 blur-3xl" />
          </div>

          <div className="relative max-w-7xl mx-auto px-5 md:px-8 py-6 md:py-10">
            {/* Header */}
            <header className="flex items-center justify-between mb-10 md:mb-14 gap-4 flex-wrap">
              <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground mb-2">Live Dashboard</div>
                <h1 className="font-display text-4xl md:text-6xl tracking-tight leading-none">
                  Aura<span className="text-accent">.</span>
                </h1>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <ThemeSwitcher />
                <UserMenu />
              </div>
            </header>

            {/* Controls */}
            <div className="mb-6 flex justify-end">{controls}</div>

            {/* Stat row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
              <AuraStatCard label="Users" value={metrics.users} delta={12.4} delay={0} />
              <AuraStatCard label="Revenue" value={metrics.revenue} prefix="$" delta={8.1} delay={80} />
              <AuraStatCard label="Orders" value={metrics.orders} delta={-2.3} delay={160} />
              <AuraStatCard label="Rating" value={metrics.rating} suffix="/50" delta={3.7} delay={240} />
            </div>

            {/* Hairline divider */}
            <div className="border-t hairline my-8" />

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-4 mb-6">
              <div className="lg:col-span-2">
                <AuraAreaChart data={metrics.lineData} title="Activity over time" subtitle={`Last ${range}`} />
              </div>
              <AuraPieChart data={metrics.pieData} title="Traffic sources" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 md:gap-4">
              <AuraBarChart data={metrics.barData} title="Day of week" subtitle="Distribution" />
              <AuraActivityFeed />
            </div>

            <footer className="mt-14 text-center text-xs text-muted-foreground tracking-widest uppercase">
              Streaming via Supabase Realtime · {eventCount} events
            </footer>
          </div>
        </div>
      </>
    );
  }

  // ===== DOODLE THEME =====
  return (
    <>
      <ThemeOnboarding />
      <div className="min-h-screen bg-background p-4 md:p-8 relative overflow-hidden transition-colors duration-500">
        <DoodleStar className="absolute top-6 right-[15%] text-doodle-mustard/30 animate-float" size={40} />
        <DoodleStar className="absolute top-[22%] left-4 text-doodle-coral/25 animate-float" size={24} style={{ animationDelay: "1s" }} />
        <DoodleSpiral className="absolute top-[10%] right-8 text-doodle-lavender/25 animate-wobble" />
        <DoodleCircle className="absolute top-[40%] right-6 text-doodle-teal/20 animate-float" size={44} style={{ animationDelay: "2s" }} />
        <DoodleCross className="absolute top-[55%] left-6 text-doodle-mustard/20 animate-wobble" size={18} />
        <DoodleHeart className="absolute top-[70%] right-[10%] text-doodle-coral/20 animate-float" size={28} style={{ animationDelay: "0.5s" }} />
        <DoodleStar className="absolute bottom-[15%] left-[8%] text-doodle-lavender/20 animate-float" size={20} style={{ animationDelay: "1.5s" }} />
        <DoodleSpiral className="absolute bottom-[30%] right-[5%] text-doodle-mint/20 animate-wobble" />
        <DoodleCross className="absolute bottom-10 left-[20%] text-doodle-teal/15" size={14} />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center justify-between mb-8 animate-scribble-in flex-wrap gap-3">
            <div className="relative">
              <h1 className="text-3xl md:text-5xl font-bold text-foreground">✏️ Doodle Dashboard</h1>
              <SquigglyLine className="text-doodle-coral/60 mt-1" />
              <p className="text-muted-foreground mt-2 text-sm md:text-lg">
                {connected ? "🟢 Live" : "🔴 Connecting..."} · {eventCount} events streamed
              </p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <ThemeSwitcher />
              <UserMenu />
            </div>
          </div>

          <div className="mb-6 flex justify-end">{controls}</div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-8 relative">
            <DoodleStatCard title="Users" value={metrics.users} icon="👥" color="coral" delay={0} />
            <DoodleStatCard title="Revenue" value={metrics.revenue} suffix="$" icon="💰" color="teal" delay={100} />
            <DoodleStatCard title="Orders" value={metrics.orders} icon="📦" color="mustard" delay={200} />
            <DoodleStatCard title="Rating" value={metrics.rating} suffix="/50" icon="⭐" color="lavender" delay={300} />
          </div>

          <div className="flex items-center gap-3 mb-6">
            <DoodleZigzag className="text-doodle-mustard/40" />
            <DoodleStar className="text-doodle-teal/40" size={16} />
            <DoodleZigzag className="text-doodle-mustard/40" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8 relative">
            <DoodleLineChart data={metrics.lineData.map((d) => ({ name: d.name, visitors: d.value, sales: d.value }))} />
            <DoodleBarChart data={metrics.barData} />
          </div>

          <div className="flex items-center justify-end gap-2 mb-6">
            <DoodleCircle className="text-doodle-lavender/30" size={14} />
            <SquigglyLine className="text-doodle-lavender/30" />
            <DoodleCircle className="text-doodle-lavender/30" size={14} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <DoodlePieChart data={metrics.pieData} />
            <DoodleActivityFeed />
          </div>

          <div className="text-center mt-10 text-muted-foreground animate-float flex items-center justify-center gap-2 flex-wrap">
            <DoodleStar className="text-doodle-mustard/40" size={16} />
            <span className="text-2xl">🖍️</span>
            <span className="text-sm">live data via Supabase Realtime · events stream every ~3s</span>
            <DoodleStar className="text-doodle-mustard/40" size={16} />
          </div>
        </div>
      </div>
    </>
  );
};

export default Index;
