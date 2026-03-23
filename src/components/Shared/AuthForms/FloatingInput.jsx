import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

export function FloatingInput({
  label,
  type = "text",
  value,
  onChange,
  autoComplete,
  error,
  rightEl,
}) {
  const [focused, setFocused] = useState(false);
  const floated = focused || value.length > 0;

  return (
    <div className="flex flex-col gap-1">
      <div className="relative pt-4">
        {/* Floating label */}
        <label
          className={cn(
            "absolute left-0 pointer-events-none transition-all duration-150 select-none",
            floated
              ? "top-0 text-[11px] font-medium text-primary"
              : "top-4 text-sm text-muted-foreground"
          )}
        >
          {label}
        </label>

        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          autoComplete={autoComplete}
          className={cn(
            "w-full border-b bg-transparent py-1.5 text-sm text-foreground outline-none transition-colors duration-150",
            rightEl && "pr-8",
            error
              ? "border-destructive"
              : focused
              ? "border-primary"
              : "border-border"
          )}
        />

        {/* Right slot (e.g. show/hide toggle) */}
        {rightEl && (
          <div className="absolute right-0 bottom-1.5 flex items-center">
            {rightEl}
          </div>
        )}

        {/* Animated underline accent */}
        <span
          className={cn(
            "absolute bottom-0 left-0 h-px bg-primary transition-all duration-200",
            focused ? "w-full" : "w-0"
          )}
        />
      </div>

      {error && (
        <span className="text-[11px] text-destructive">{error}</span>
      )}
    </div>
  );
}

export function FloatingPasswordInput({ label, value, onChange, autoComplete, error }) {
  const [show, setShow] = useState(false);
  return (
    <FloatingInput
      label={label}
      type={show ? "text" : "password"}
      value={value}
      onChange={onChange}
      autoComplete={autoComplete}
      error={error}
      rightEl={
        <button
          type="button"
          tabIndex={-1}
          onClick={() => setShow(v => !v)}
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      }
    />
  );
}
