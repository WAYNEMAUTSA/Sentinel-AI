"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Zap } from "lucide-react";

const NAV_LINKS = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Demo", href: "#demo" },
  { label: "Pricing", href: "#pricing" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ── Floating island navbar (scrolled) ── */}
      <div
        className={`fixed z-50 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          scrolled
            ? "top-4 left-1/2 -translate-x-1/2 w-[min(680px,90vw)]"
            : "top-0 left-0 right-0 w-full"
        }`}
      >
        <nav
          className="transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{
            background: scrolled
              ? "rgba(8,8,8,0.92)"
              : "rgba(5,5,5,0)",
            backdropFilter: scrolled ? "blur(20px)" : "blur(0px)",
            border: scrolled
              ? "1px solid rgba(255,255,255,0.06)"
              : "1px solid transparent",
            borderRadius: scrolled ? "9999px" : "0px",
            padding: scrolled ? "0.5rem 1.5rem" : "0 2rem",
            boxShadow: scrolled
              ? "0 0 0 1px rgba(255,59,59,0.08), 0 8px 40px rgba(0,0,0,0.6), 0 0 20px rgba(255,59,59,0.04)"
              : "none",
          }}
        >
          <div
            className="flex items-center justify-between transition-all duration-500"
            style={{ height: scrolled ? "48px" : "56px" }}
          >
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 group"
              style={{ cursor: "none" }}
            >
              <div
                className="flex items-center justify-center rounded-lg transition-all duration-300 group-hover:scale-110"
                style={{
                  width: scrolled ? 26 : 30,
                  height: scrolled ? 26 : 30,
                  background: "#FF3B3B",
                  boxShadow: "0 0 14px rgba(255,59,59,0.5)",
                  transition: "all 0.3s ease",
                }}
              >
                <Zap
                  style={{
                    width: scrolled ? 12 : 14,
                    height: scrolled ? 12 : 14,
                    color: "white",
                    fill: "white",
                  }}
                />
              </div>
              <span
                className="font-mono font-semibold tracking-widest text-white transition-all duration-300"
                style={{ fontSize: scrolled ? "0.7rem" : "0.8rem" }}
              >
                SENTINEL
              </span>
            </Link>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  style={{ cursor: "none" }}
                  className="font-mono text-xs tracking-wider transition-all duration-200"
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "#fff")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "#555")
                  }
                >
                  <span style={{ color: "#555" }}>{link.label}</span>
                </Link>
              ))}
            </div>

            {/* CTAs */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/auth"
                style={{ cursor: "none" }}
                className="font-mono text-xs tracking-wider transition-colors duration-200"
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = "#fff")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = "#555")
                }
              >
                <span style={{ color: "#555" }}>Sign in</span>
              </Link>

              <Link href="/auth" style={{ cursor: "none" }}>
                <button
                  className="font-mono font-semibold tracking-wider transition-all duration-200"
                  style={{
                    background: "#FF3B3B",
                    color: "#fff",
                    border: "none",
                    borderRadius: "9999px",
                    padding: scrolled ? "0.35rem 1.1rem" : "0.4rem 1.25rem",
                    fontSize: "0.7rem",
                    boxShadow: "0 0 16px rgba(255,59,59,0.35)",
                    cursor: "none",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      "#e03232";
                    (e.currentTarget as HTMLElement).style.boxShadow =
                      "0 0 24px rgba(255,59,59,0.55)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      "#FF3B3B";
                    (e.currentTarget as HTMLElement).style.boxShadow =
                      "0 0 16px rgba(255,59,59,0.35)";
                  }}
                >
                  Get Started
                </button>
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden flex flex-col gap-1.5 p-2"
              style={{ cursor: "none", background: "none", border: "none" }}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span
                className="block w-5 h-px transition-all duration-300"
                style={{
                  background: "#555",
                  transform: mobileOpen
                    ? "rotate(45deg) translate(2px, 2px)"
                    : "none",
                }}
              />
              <span
                className="block w-5 h-px transition-all duration-300"
                style={{
                  background: "#555",
                  opacity: mobileOpen ? 0 : 1,
                }}
              />
              <span
                className="block w-5 h-px transition-all duration-300"
                style={{
                  background: "#555",
                  transform: mobileOpen
                    ? "rotate(-45deg) translate(2px, -2px)"
                    : "none",
                }}
              />
            </button>
          </div>
        </nav>

        {/* Mobile dropdown */}
        <div
          className="md:hidden overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{
            maxHeight: mobileOpen ? "300px" : "0px",
            marginTop: mobileOpen ? "8px" : "0px",
          }}
        >
          <div
            className="rounded-2xl p-4 flex flex-col gap-3"
            style={{
              background: "rgba(8,8,8,0.95)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.06)",
              boxShadow: "0 8px 40px rgba(0,0,0,0.6)",
            }}
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-mono text-xs tracking-wider py-2 border-b"
                style={{
                  color: "#555",
                  borderColor: "#111",
                  cursor: "none",
                }}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/auth" onClick={() => setMobileOpen(false)}>
              <button
                className="w-full font-mono font-semibold text-xs tracking-wider py-3 rounded-full mt-1"
                style={{
                  background: "#FF3B3B",
                  color: "#fff",
                  border: "none",
                  cursor: "none",
                }}
              >
                Get Started →
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Spacer so content doesn't sit under the full-width navbar */}
      <div style={{ height: "56px" }} />
    </>
  );
}