import { Link, useLocation } from "react-router-dom";
import { Flame, Network, GitBranch, ListOrdered, Trophy } from "lucide-react";

interface NavbarProps {
  dailyStreak?: number;
  totalXp?: number;
}

const NAV_ITEMS = [
  { to: "/trees", label: "Trees", icon: GitBranch },
  { to: "/graphs", label: "Graphs", icon: Network },
  { to: "/linked-lists", label: "Linked Lists", icon: ListOrdered },
];

export function Navbar({ dailyStreak = 0, totalXp = 0 }: NavbarProps) {
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-500/40">
            C
          </span>
          <span>CactNode</span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
            const active = pathname.startsWith(to);
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-1.5 rounded-lg py-1.5 text-sm font-medium transition ${
                  active
                    ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40"
                    : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 text-xs font-semibold">
          <div className="flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-1 text-amber-300 ring-1 ring-amber-500/30">
            <Flame className="h-3.5 w-" />
            <span>{dailyStreak}d</span>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-indigo-500/15 px-2.5 py-1 text-indigo-300 ring-1 ring-indigo-500/30">
            <Trophy className="h-3.5 w-" />
            <span>{totalXp} XP</span>
          </div>
        </div>
      </div>
    </header>
  );
}
