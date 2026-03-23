import React, { useState } from 'react';
import { Bell, ChevronDown, Settings, LogOut, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { useNavigate } from 'react-router-dom';
import { SidebarTrigger } from '../ui/sidebar';
import { Separator } from '../ui/separator';
import { Avatar, AvatarFallback } from '../ui/avatar';

// ─── Mock user ────────────────────────────────────────────────────────────────

const MOCK_USER = {
  name: "Kwame Asante",
  role: "Admin",
  initials: "KA",
};


// ─── Header ───────────────────────────────────────────────────────────────────

const Header = ({ pageTitle }) => {
  const navigate = useNavigate();
  const [userOpen, setUserOpen] = useState(false);
  const { isDark, toggle: toggleTheme } = useTheme();
  const unreadCount = 2;

  return (
    <header className="sticky top-0 z-40 flex h-14 bg-primary text-background shrink-0 items-center gap-3 border-b border-border px-4 backdrop-blur-2xl">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="h-4 bg-background/20" />

      <h1 className="text-sm font-semibold text-background tracking-tight truncate">
        {pageTitle}
      </h1>

      <div className="ml-auto flex items-center gap-3 shrink-0">
        {/* Date — hidden on mobile */}
        <span className="text-xs text-background/70 hidden sm:block">
          {new Date().toLocaleDateString("en-GB", {
            weekday: "short",
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </span>

        <Separator orientation="vertical" className="h-4 bg-background/20 hidden sm:block" />

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-background/80 hover:bg-background/10 hover:text-background transition-colors"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        {/* Notification bell */}
        <div className="relative">
          <button
            onClick={() => navigate("/notifications")}
            className="relative flex h-8 w-8 items-center justify-center rounded-lg text-background/80 hover:bg-background/10 hover:text-background transition-colors"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

        </div>

        <Separator orientation="vertical" className="h-4 bg-background/20" />

        {/* User avatar + dropdown */}
        <div className="relative">
          <button
            onClick={() => setUserOpen(v => !v)}
            className="flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-background/10 transition-colors"
          >
            <Avatar className="h-7 w-7">
              <AvatarFallback className="bg-background/20 text-background text-[11px] font-bold">
                {MOCK_USER.initials}
              </AvatarFallback>
            </Avatar>
            <div className="hidden sm:flex flex-col leading-none text-left">
              <span className="text-xs font-semibold text-background">{MOCK_USER.name}</span>
              <span className="text-[10px] text-background/60">{MOCK_USER.role}</span>
            </div>
            <ChevronDown className={`h-3.5 w-3.5 text-background/60 transition-transform duration-200 ${userOpen ? "rotate-180" : ""}`} />
          </button>

          {userOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setUserOpen(false)} />
              <div className="absolute right-0 top-full mt-2 w-44 rounded-xl border border-border bg-background shadow-xl z-50 overflow-hidden">
                <div className="px-3 py-2.5 border-b border-border">
                  <p className="text-xs font-semibold text-foreground">{MOCK_USER.name}</p>
                  <p className="text-[11px] text-muted-foreground">{MOCK_USER.role}</p>
                </div>
                <div className="p-1">
                  <button
                    onClick={() => { navigate("/settings"); setUserOpen(false); }}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                  >
                    <Settings className="h-3.5 w-3.5 text-muted-foreground" />
                    Settings
                  </button>
                  <button className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-red-500 hover:bg-red-500/10 transition-colors">
                    <LogOut className="h-3.5 w-3.5" />
                    Log out
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
