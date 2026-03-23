import { cn } from "@/lib/utils";

const ROLES = [
  {
    value: "admin",
    label: "Admin",
    desc: "Full access",
    active: "border-rose-400 bg-rose-50 dark:bg-rose-950/40",
    dot: "bg-rose-500",
    text: "text-rose-600 dark:text-rose-400",
  },
  {
    value: "manager",
    label: "Manager",
    desc: "Reports & stock",
    active: "border-amber-400 bg-amber-50 dark:bg-amber-950/40",
    dot: "bg-amber-500",
    text: "text-amber-600 dark:text-amber-400",
  },
  {
    value: "cashier",
    label: "Cashier",
    desc: "POS terminal only",
    active: "border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40",
    dot: "bg-emerald-500",
    text: "text-emerald-600 dark:text-emerald-400",
  },
];

export function RoleSelector({ selected, onChange }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-foreground">Role</label>
      <div className="grid grid-cols-3 gap-2">
        {ROLES.map(r => {
          const isActive = selected === r.value;
          return (
            <button
              key={r.value}
              type="button"
              onClick={() => onChange(r.value)}
              className={cn(
                "flex flex-col items-start gap-1 rounded-lg border p-2.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isActive
                  ? r.active
                  : "border-border hover:bg-muted/50"
              )}
            >
              <span className="flex items-center gap-1.5">
                <span className={cn("h-2 w-2 rounded-full shrink-0", isActive ? r.dot : "bg-muted-foreground/40")} />
                <span className={cn("text-xs font-semibold", isActive ? r.text : "text-foreground")}>
                  {r.label}
                </span>
              </span>
              <span className="text-[11px] text-muted-foreground leading-none">{r.desc}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
