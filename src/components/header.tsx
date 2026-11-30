"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Lock, Moon, RotateCcw, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InstallPwaButton } from "@/components/install-pwa-button";

interface HeaderProps {
  showReset?: boolean;
  onReset?: () => void;
}

const emptySubscribe = () => () => {};

export function Header({ showReset, onReset }: HeaderProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div
            aria-hidden="true"
            className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-indigo-900 text-white shadow-[0_2px_10px_rgba(79,70,229,0.35)] ring-1 ring-white/20 transition-transform duration-200 hover:scale-105"
          >
            {/* Subtle aesthetic document spark overlay */}
            <svg
              className="absolute h-5 w-5 text-white/90"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <line x1="10" y1="9" x2="8" y2="9" />
            </svg>
            <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3 items-center justify-center rounded-full bg-emerald-400 ring-2 ring-background">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-700 animate-pulse" />
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl tracking-tight text-foreground font-semibold">
              Resuma
            </span>
            <span className="hidden sm:inline-block text-[10px] uppercase tracking-wider text-muted-foreground -mt-1 font-mono">
              AI Critique
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground"
            title="Your resume is processed in memory and discarded immediately after review"
          >
            <Lock className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
            <span>Your resume is never stored</span>
          </div>

          <InstallPwaButton />

          {showReset && onReset && (
            <Button
              variant="outline"
              size="sm"
              onClick={onReset}
              className="gap-1.5"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>New review</span>
            </Button>
          )}

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={
              mounted && resolvedTheme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
          >
            {mounted && resolvedTheme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
