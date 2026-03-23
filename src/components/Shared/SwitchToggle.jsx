import { Switch } from "radix-ui";
import { cn } from "@/lib/utils";

/**
 * SwitchToggle — the pill switch only.
 *
 * Props:
 *   checked        boolean   — controlled value
 *   onCheckedChange fn       — called with new boolean
 *   disabled       boolean   — optional
 */
export function SwitchToggle({ checked, onCheckedChange, disabled = false }) {
  return (
    <Switch.Root
      type="button"
      checked={checked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      className={cn(
        "relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent",
        "transition-colors duration-200 outline-none",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
        "disabled:cursor-not-allowed disabled:opacity-50"
      )}
    >
      <Switch.Thumb className="block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0" />
    </Switch.Root>
  );
}

/**
 * SwitchToggleRow — label + description on the left, switch on the right.
 *
 * Props:
 *   label          string    — required
 *   desc           string    — optional sub-text
 *   checked        boolean   — controlled value
 *   onCheckedChange fn       — called with new boolean
 *   defaultChecked boolean   — used when uncontrolled (settings sections)
 *   disabled       boolean   — optional
 */
export function SwitchToggleRow({
  label,
  desc,
  checked,
  onCheckedChange,
  defaultChecked,
  disabled = false,
}) {
  // Support both controlled (checked + onCheckedChange) and
  // uncontrolled (defaultChecked) usage patterns.
  const isControlled = checked !== undefined;

  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-medium text-foreground">{label}</span>
        {desc && <span className="text-xs text-muted-foreground">{desc}</span>}
      </div>

      {isControlled ? (
        <SwitchToggle
          checked={checked}
          onCheckedChange={onCheckedChange}
          disabled={disabled}
        />
      ) : (
        // Uncontrolled — settings sections pass only defaultChecked
        <UncontrolledSwitch defaultChecked={defaultChecked} disabled={disabled} />
      )}
    </div>
  );
}

// Internal uncontrolled wrapper for settings sections that don't lift state up
function UncontrolledSwitch({ defaultChecked = false, disabled }) {
  return (
    <Switch.Root
      type="button"
      defaultChecked={defaultChecked}
      disabled={disabled}
      className={cn(
        "relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent",
        "transition-colors duration-200 outline-none",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
        "disabled:cursor-not-allowed disabled:opacity-50"
      )}
    >
      <Switch.Thumb className="block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0" />
    </Switch.Root>
  );
}
