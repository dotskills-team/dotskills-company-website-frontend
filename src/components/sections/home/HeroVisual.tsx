"use client";

import {
  Check,
  Cloud,
  Cpu,
  Database,
  Rocket,
  ShieldCheck,
  Smartphone,
  Zap,
} from "lucide-react";

const ORBIT_ITEMS = [
  { icon: Cloud, angle: 0 },
  { icon: Database, angle: 72 },
  { icon: ShieldCheck, angle: 144 },
  { icon: Smartphone, angle: 216 },
  { icon: Cpu, angle: 288 },
];

const CODE_LINES = [
  { indent: 0, parts: [["w-14", "bg-secondary"], ["w-20", "bg-foreground/30"]] },
  { indent: 1, parts: [["w-10", "bg-foreground/25"], ["w-24", "bg-secondary/60"]] },
  { indent: 1, parts: [["w-16", "bg-secondary/60"], ["w-12", "bg-foreground/25"]] },
  { indent: 2, parts: [["w-28", "bg-foreground/30"]] },
  { indent: 2, parts: [["w-12", "bg-secondary"], ["w-20", "bg-foreground/25"]] },
  { indent: 1, parts: [["w-8", "bg-foreground/25"]] },
  { indent: 0, parts: [["w-6", "bg-secondary"]] },
];

const BARS = [45, 70, 55, 90, 75, 98];

export default function HeroVisual() {
  return (
    <div className="relative hidden h-[650px] items-center justify-center lg:flex">
      <style>{`
        @keyframes hv-spin { to { transform: rotate(360deg); } }
        @keyframes hv-spin-rev { to { transform: rotate(-360deg); } }
        @keyframes hv-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-14px); }
        }
        @keyframes hv-pulse {
          0%, 100% { opacity: .5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.12); }
        }
        @keyframes hv-orbit {
          from { transform: rotate(var(--a)) translateX(250px) rotate(calc(-1 * var(--a))); }
          to   { transform: rotate(calc(var(--a) + 360deg)) translateX(250px) rotate(calc(-1 * (var(--a) + 360deg))); }
        }
        @keyframes hv-line {
          from { opacity: 0; transform: translateX(-10px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes hv-bar {
          0%, 100% { transform: scaleY(.55); }
          50% { transform: scaleY(1); }
        }
        @keyframes hv-blink { 50% { opacity: 0; } }
        @keyframes hv-progress {
          0% { width: 0%; }
          80%, 100% { width: 100%; }
        }
        @keyframes hv-ping {
          0% { transform: scale(1); opacity: .6; }
          100% { transform: scale(2.4); opacity: 0; }
        }
        .hv-spin { animation: hv-spin 40s linear infinite; }
        .hv-spin-rev { animation: hv-spin-rev 60s linear infinite; }
        .hv-float { animation: hv-float 6s ease-in-out infinite; }
        .hv-pulse { animation: hv-pulse 4s ease-in-out infinite; }
        .hv-orbit { animation: hv-orbit 36s linear infinite; }
        .hv-line { opacity: 0; animation: hv-line .5s ease-out forwards; }
        .hv-bar { transform-origin: bottom; animation: hv-bar 2.4s ease-in-out infinite; }
        .hv-blink { animation: hv-blink 1s steps(1) infinite; }
        .hv-progress { animation: hv-progress 4s ease-in-out infinite; }
        .hv-ping { animation: hv-ping 2s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hv-spin, .hv-spin-rev, .hv-float, .hv-pulse, .hv-orbit,
          .hv-bar, .hv-blink, .hv-progress, .hv-ping { animation: none !important; }
          .hv-line { animation: none !important; opacity: 1; }
        }
      `}</style>

      {/* Rings */}
      <div className="hv-spin absolute size-[540px] rounded-full border border-dashed border-border/70" />
      <div className="hv-spin-rev absolute size-[440px] rounded-full border border-secondary/20">
        <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-secondary shadow-[0_0_20px] shadow-secondary" />
      </div>
      <div className="hv-pulse absolute size-[300px] rounded-full bg-secondary/15 blur-[90px]" />

      {/* Orbiting icons */}
      {ORBIT_ITEMS.map(({ icon: Icon, angle }) => (
        <div
          key={angle}
          className="hv-orbit absolute left-1/2 top-1/2 -ml-[22px] -mt-[22px]"
          style={{ ["--a" as string]: `${angle}deg` }}
        >
          <div className="flex size-11 items-center justify-center rounded-full border border-border bg-background/90 text-secondary shadow-lg backdrop-blur">
            <Icon className="size-[18px]" />
          </div>
        </div>
      ))}

      {/* Code window */}
      <div className="hv-float relative z-20 w-[330px] overflow-hidden rounded-2xl border border-border bg-background/90 shadow-[0_30px_90px_rgba(0,0,0,0.18)] backdrop-blur-xl">
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <span className="size-2.5 rounded-full bg-red-400/80" />
          <span className="size-2.5 rounded-full bg-yellow-400/80" />
          <span className="size-2.5 rounded-full bg-green-400/80" />
          <span className="ml-3 font-mono text-[10px] tracking-wide text-muted-foreground">
            app/product.tsx
          </span>
        </div>

        <div className="space-y-3 px-5 py-5">
          {CODE_LINES.map((line, i) => (
            <div
              key={i}
              className="hv-line flex items-center gap-2"
              style={{
                paddingLeft: `${line.indent * 18}px`,
                animationDelay: `${i * 0.25}s`,
              }}
            >
              {line.parts.map(([w, c], j) => (
                <span key={j} className={`h-2 rounded-full ${w} ${c}`} />
              ))}
              {i === CODE_LINES.length - 1 && (
                <span className="hv-blink ml-1 h-4 w-0.5 bg-secondary" />
              )}
            </div>
          ))}
        </div>

        <div className="border-t border-border px-5 py-4">
          <div className="mb-2 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <span>Building</span>
            <span className="text-secondary">Live</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-border">
            <div className="hv-progress h-full rounded-full bg-secondary" />
          </div>
        </div>
      </div>

      {/* Performance card */}
      <div
        className="hv-float absolute left-0 top-[110px] z-30 w-[170px] rounded-2xl border border-border bg-background/95 p-4 shadow-xl backdrop-blur"
        style={{ animationDelay: "-2s" }}
      >
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
            Performance
          </p>
          <Zap className="size-3.5 text-secondary" />
        </div>
        <p className="mt-1 text-2xl font-black tracking-tight">99.9%</p>
        <div className="mt-3 flex h-10 items-end gap-1.5">
          {BARS.map((h, i) => (
            <span
              key={i}
              className="hv-bar w-full rounded-sm bg-secondary/80"
              style={{ height: `${h}%`, animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>

      {/* Deployed chip */}
      <div
        className="hv-float absolute bottom-[120px] right-0 z-30 flex items-center gap-3 rounded-2xl border border-border bg-background/95 px-4 py-3 shadow-xl backdrop-blur"
        style={{ animationDelay: "-4s" }}
      >
        <div className="relative flex size-9 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
          <span className="hv-ping absolute inset-0 rounded-full bg-secondary" />
          <Check className="relative size-4" />
        </div>
        <div>
          <p className="text-sm font-semibold leading-none">Deployed</p>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Production · 0 errors
          </p>
        </div>
        <Rocket className="size-4 text-secondary" />
      </div>
    </div>
  );
}
