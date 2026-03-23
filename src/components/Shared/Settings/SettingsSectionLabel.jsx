import { cn } from "@/lib/utils";

const badgeStyles = {
  admin: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  manager: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  all: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
};

export function SettingsSectionLabel({ children, badge }) {
  return (
    <div className="flex items-center gap-2 mb-3 mt-1">
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {children}
      </span>
      {badge && (
        <span
          className={cn(
            "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
            badgeStyles[badge.variant] ?? badgeStyles.all
          )}
        >
          {badge.text}
        </span>
      )}
    </div>
  );
}
