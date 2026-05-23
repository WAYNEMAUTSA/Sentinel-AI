"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

/* ── Signal feed data ── */
const SIGNALS = [
  {
    id: 1,
    user: "#2841",
    event: "Rage click — checkout btn",
    cdi: 30,
    color: "#F5A623",
    tag: "WARN",
  },
  {
    id: 2,
    user: "#1093",
    event: "Payment failed × 3",
    cdi: 55,
    color: "#F5A623",
    tag: "WARN",
  },
  {
    id: 3,
    user: "#7742",
    event: "CDI threshold breached",
    cdi: 61,
    color: "#FF2B2B",
    tag: "ALERT",
  },
  {
    id: 4,
    user: "AGENT",
    event: "WhatsApp intervention sent",
    cdi: null,
    color: "#00C97A",
    tag: "ACT",
  },
  {
    id: 5,
    user: "#7742",
    event: "Discount accepted — order placed",
    cdi: null,
    color: "#00C97A",
    tag: "OK",
  },
  {
    id: 6,
    user: "#3310",
    event: "Inactivity — 4 min 12 sec",
    cdi: 40,
    color: "#F5A623",
    tag: "WARN",
  },
  {
    id: 7,
    user: "#5521",
    event: "Viewed cancellation page",
    cdi: 20,
    color: "#4A6080",
    tag: "INFO",
  },
  {
    id: 8,
    user: "AGENT",
    event: "Telegram alert — user #3310",
    cdi: null,
    color: "#00C97A",
    tag: "ACT",
  },
];

const METRICS = [
  { label: "Churn intercepted", value: "68%", note: "avg. across stores" },
  { label: "Revenue saved", value: "$12.4k", note: "this month" },
  { label: "Interventions", value: "1,240", note: "last 30 days" },
];

export default function Hero() {
  const [visibleSignals, setVisibleSignals] = useState<typeof SIGNALS>([]);
  const [cdi, setCdi] = useState(0);
  const [intervening, setIntervening] = useState(false);
  const [tick, setTick] = useState(0);
  const indexRef = useRef(0);

  /* Clock tick */
  useEffect(() => {
    const t = setInterval(() => setTick((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, []);

  /* Signal feed */
  useEffect(() => {
    const interval = setInterval(() => {
      const next = SIGNALS[indexRef.current % SIGNALS.length];
      setVisibleSignals((prev) => [next, ...prev].slice(0, 6));
      if (next.cdi !== null) {
        setCdi(next.cdi);
        setIntervening(next.cdi >= 61);
      } else {
        setTimeout(() => {
          setCdi(0);
          setIntervening(false);
        }, 1800);
      }
      indexRef.current += 1;
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const timeStr = new Date().toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-14">

      {/* ── Background dot grid ── */}
      <div className="absolute inset-0 bg-dot-grid opacity-60" />

      {/* ── Ambient glows ── */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "-10%",
          right: "-5%",
          width: 600,
          height: 600,
          background:
            "radial-gradient(ellipse at center, rgba(255,43,43,0.07) 0%, transparent 65%)",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: "5%",
          left: "-8%",
          width: 500,
          height: 500,
          background:
            "radial-gradient(ellipse at center, rgba(59,130,246,0.06) 0%, transparent 65%)",
        }}
      />

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_1.15fr] gap-12 xl:gap-20 items-center min-h-[calc(100vh-56px)]">

          {/* ════ LEFT: Copy ════ */}
          <div className="flex flex-col gap-8 py-16 lg:py-0">

            {/* Status pill */}
            <div
              className="inline-flex items-center gap-2 w-fit px-3 py-1.5 border border-[#1C2E4A] bg-[#0C1425]"
              id="hero-status-badge"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[#00C97A] animate-pulse-green" />
              <span
                className="text-[10px] tracking-[0.18em] uppercase text-[#4A6080]"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                System online — 23 stores monitored
              </span>
            </div>

            {/* Headline — tight & direct */}
            <div className="flex flex-col gap-3">
              <h1
                className="text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[1.04] tracking-tight text-white"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Your store leaks
                <br />
                <span
                  className="relative inline-block"
                  style={{ color: "#FF2B2B" }}
                >
                  revenue silently.
                  {/* Underline scratch */}
                  <span
                    className="absolute -bottom-1 left-0 right-0 h-px opacity-40"
                    style={{
                      background:
                        "linear-gradient(90deg, #FF2B2B, transparent)",
                    }}
                  />
                </span>
                <br />
                <span style={{ color: "#00C97A" }}>We plug the hole.</span>
              </h1>

              <p
                className="text-[#4A6080] text-base leading-relaxed max-w-[380px]"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Sentinel watches every visitor in real time. Rage clicks,
                payment errors, long pauses — it detects the signal and acts
                before they leave.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3" id="hero-cta">
              <Link
                href="/auth"
                id="hero-cta-primary"
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white tracking-[0.1em] uppercase bg-[#FF2B2B] hover:bg-[#e02020] transition-colors duration-200"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                Connect Your Store
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="#live-demo"
                id="hero-cta-secondary"
                className="inline-flex items-center gap-2 px-5 py-3 text-xs tracking-[0.1em] uppercase text-[#4A6080] border border-[#1C2E4A] hover:border-[#243550] hover:text-white transition-all duration-200"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                Watch it work
              </Link>
            </div>

            {/* Metric strip */}
            <div
              className="flex flex-wrap gap-6 pt-6 border-t border-[#1C2E4A]"
              id="hero-metrics"
            >
              {METRICS.map((m) => (
                <div key={m.label} className="flex flex-col gap-0.5">
                  <span
                    className="text-xl font-bold text-white"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    {m.value}
                  </span>
                  <span
                    className="text-[10px] tracking-[0.12em] uppercase text-[#4A6080]"
                    style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                  >
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ════ RIGHT: Monitor Widget ════ */}
          <div className="relative flex items-center justify-center py-16 lg:py-0">
            {/* Outer halo when alert fires */}
            <div
              className={`absolute -inset-4 rounded-none pointer-events-none transition-opacity duration-700 ${
                intervening ? "opacity-100" : "opacity-0"
              }`}
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(255,43,43,0.15) 0%, transparent 70%)",
              }}
            />

            {/* Window chrome */}
            <div
              id="hero-monitor-widget"
              className={`relative w-full max-w-[520px] animate-float scanlines sweep-shimmer transition-all duration-700 ${
                intervening ? "animate-glow-red" : ""
              }`}
              style={{
                background: "#0C1425",
                border: intervening
                  ? "1px solid rgba(255,43,43,0.5)"
                  : "1px solid #1C2E4A",
                boxShadow: "0 32px 80px rgba(0,0,0,0.6)",
              }}
            >
              {/* ── Title bar ── */}
              <div
                className="flex items-center justify-between px-4 py-3 border-b border-[#1C2E4A] select-none"
                style={{ background: "#0F1A2E" }}
              >
                {/* Traffic lights */}
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                  <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                  <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                </div>
                {/* Title */}
                <span
                  className="text-[10px] tracking-[0.2em] uppercase text-[#4A6080]"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  sentinel.monitor — live
                </span>
                {/* Clock */}
                <span
                  className="text-[10px] text-[#4A6080] tabular-nums"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  {timeStr}
                </span>
              </div>

              {/* ── Status bar ── */}
              <div
                className="flex items-center gap-3 px-4 py-2.5 border-b border-[#1C2E4A]"
                style={{ background: "#0C1425" }}
              >
                <div
                  className={`flex items-center gap-1.5 ${
                    intervening ? "text-[#FF2B2B]" : "text-[#00C97A]"
                  }`}
                >
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      intervening
                        ? "bg-[#FF2B2B] animate-pulse-red"
                        : "bg-[#00C97A] animate-pulse-green"
                    }`}
                  />
                  <span
                    className="text-[10px] tracking-[0.14em] uppercase font-medium"
                    style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                  >
                    {intervening ? "Intervening" : "Monitoring"}
                  </span>
                </div>
                <div className="w-px h-3 bg-[#1C2E4A]" />
                <span
                  className="text-[10px] text-[#4A6080]"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  23 active
                </span>
                <div className="ml-auto flex items-center gap-1">
                  <span
                    className="text-[10px] text-[#4A6080]"
                    style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                  >
                    CDI
                  </span>
                  <span
                    className="text-[10px] font-semibold tabular-nums transition-colors duration-500"
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      color:
                        cdi >= 61
                          ? "#FF2B2B"
                          : cdi >= 40
                          ? "#F5A623"
                          : "#00C97A",
                    }}
                  >
                    {cdi.toString().padStart(2, "0")}/100
                  </span>
                </div>
              </div>

              {/* ── CDI bar ── */}
              <div className="px-4 pt-3 pb-2">
                <div className="relative h-1 bg-[#1C2E4A] overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 transition-all duration-700"
                    style={{
                      width: `${cdi}%`,
                      background:
                        cdi >= 61
                          ? "linear-gradient(90deg, #FF2B2B88, #FF2B2B)"
                          : cdi >= 40
                          ? "linear-gradient(90deg, #F5A62388, #F5A623)"
                          : "linear-gradient(90deg, #00C97A88, #00C97A)",
                    }}
                  />
                </div>
              </div>

              {/* ── Signal feed ── */}
              <div className="px-4 pt-2 pb-3 flex flex-col gap-0 min-h-[260px]">
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="text-[9px] tracking-[0.2em] uppercase text-[#243550]"
                    style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                  >
                    Signal Feed
                  </span>
                  <span
                    className="text-[9px] text-[#243550] animate-blink"
                    style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                  >
                    ▌
                  </span>
                </div>
                {visibleSignals.map((signal, i) => (
                  <div
                    key={`${signal.id}-${i}`}
                    className="flex items-center gap-3 py-[7px] border-b border-[#0F1A2E] animate-slide-in"
                    style={{
                      animationDelay: `${i * 40}ms`,
                    }}
                  >
                    {/* Tag */}
                    <span
                      className="text-[9px] tracking-wider w-[36px] shrink-0 text-right font-medium"
                      style={{
                        fontFamily: "'IBM Plex Mono', monospace",
                        color: signal.color,
                        opacity: 0.9,
                      }}
                    >
                      {signal.tag}
                    </span>

                    {/* Divider */}
                    <div className="w-px h-3 bg-[#1C2E4A] shrink-0" />

                    {/* User */}
                    <span
                      className="text-[10px] text-[#4A6080] w-[44px] shrink-0 tabular-nums"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      {signal.user}
                    </span>

                    {/* Event */}
                    <span
                      className="text-[10px] text-[#c8d6e8] flex-1 truncate"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      {signal.event}
                    </span>

                    {/* CDI delta */}
                    {signal.cdi !== null && (
                      <span
                        className="text-[9px] shrink-0 tabular-nums"
                        style={{
                          fontFamily: "'IBM Plex Mono', monospace",
                          color: signal.color,
                        }}
                      >
                        +{signal.cdi}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* ── Bottom status footer ── */}
              <div
                className="flex items-center gap-3 px-4 py-2.5 border-t border-[#1C2E4A]"
                style={{ background: "#080E1B" }}
              >
                {intervening ? (
                  <>
                    <div className="w-1.5 h-1.5 rounded-full bg-[#FF2B2B] animate-pulse-red shrink-0" />
                    <span
                      className="text-[10px] text-[#FF2B2B] tracking-[0.06em]"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      Agent active — WhatsApp message dispatched
                    </span>
                  </>
                ) : (
                  <>
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00C97A] animate-pulse-green shrink-0" />
                    <span
                      className="text-[10px] text-[#00C97A] tracking-[0.06em]"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      All systems nominal
                    </span>
                    <span
                      className="ml-auto text-[10px] text-[#243550]"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      uptime 99.98%
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Decorative corner marks */}
            <div className="absolute top-[calc(50%-180px)] left-[calc(50%-270px)] w-3 h-3 border-t border-l border-[#1C2E4A] pointer-events-none" />
            <div className="absolute top-[calc(50%-180px)] right-[calc(50%-270px)] w-3 h-3 border-t border-r border-[#1C2E4A] pointer-events-none" />
            <div className="absolute bottom-[calc(50%-200px)] left-[calc(50%-270px)] w-3 h-3 border-b border-l border-[#1C2E4A] pointer-events-none" />
            <div className="absolute bottom-[calc(50%-200px)] right-[calc(50%-270px)] w-3 h-3 border-b border-r border-[#1C2E4A] pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
}