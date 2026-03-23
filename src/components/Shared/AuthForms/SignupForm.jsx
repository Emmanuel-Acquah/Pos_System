import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { FloatingInput, FloatingPasswordInput } from "./FloatingInput";
import { RoleSelector } from "./RoleSelector";

function StrengthBar({ password }) {
  const strength = (() => {
    if (!password) return 0;
    let s = 0;
    if (password.length >= 8)          s++;
    if (/[A-Z]/.test(password))        s++;
    if (/[0-9]/.test(password))        s++;
    if (/[^A-Za-z0-9]/.test(password)) s++;
    return s;
  })();

  const meta = [
    null,
    { label: "Weak",   color: "bg-destructive" },
    { label: "Fair",   color: "bg-amber-400"   },
    { label: "Good",   color: "bg-blue-500"    },
    { label: "Strong", color: "bg-emerald-500" },
  ];

  return (
    <div className="flex items-center gap-2 mt-1">
      <div className="flex gap-1 flex-1">
        {[1, 2, 3, 4].map(n => (
          <div
            key={n}
            className={cn(
              "h-0.5 flex-1 rounded-full transition-colors duration-200",
              n <= strength ? meta[strength]?.color : "bg-border"
            )}
          />
        ))}
      </div>
      {strength > 0 && (
        <span className="text-[11px] text-muted-foreground w-10 shrink-0">
          {meta[strength]?.label}
        </span>
      )}
    </div>
  );
}

export function SignupForm({ onSuccess }) {
  const [name, setName]         = useState("");
  const [phone, setPhone]       = useState("");
  const [email, setEmail]       = useState("");
  const [role, setRole]         = useState("cashier");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm]   = useState("");
  const [errors, setErrors]     = useState({});
  const [loading, setLoading]   = useState(false);

  function validate() {
    const e = {};
    if (!name.trim())                      e.name     = "Full name is required";
    if (!phone.trim())                     e.phone    = "Phone number is required";
    if (!email)                            e.email    = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email    = "Enter a valid email";
    if (!password)                         e.password = "Password is required";
    else if (password.length < 8)          e.password = "Minimum 8 characters";
    if (confirm !== password)              e.confirm  = "Passwords do not match";
    return e;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setLoading(true);
    await new Promise(r => setTimeout(r, 1400));
    setLoading(false);
    onSuccess?.({ name, email, phone, role });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <div className="flex flex-col gap-5">
        <FloatingInput
          label="Full name"
          value={name}
          onChange={setName}
          autoComplete="name"
          error={errors.name}
        />

        {/* Phone + Email side by side */}
        <div className="grid grid-cols-2 gap-6">
          <FloatingInput
            label="Phone"
            value={phone}
            onChange={setPhone}
            autoComplete="tel"
            error={errors.phone}
          />
          <FloatingInput
            label="Email address"
            type="email"
            value={email}
            onChange={setEmail}
            autoComplete="email"
            error={errors.email}
          />
        </div>
      </div>

      <RoleSelector selected={role} onChange={setRole} />

      <div className="flex flex-col gap-5">
        <div>
          <FloatingPasswordInput
            label="Password"
            value={password}
            onChange={setPassword}
            autoComplete="new-password"
            error={errors.password}
          />
          {password && <StrengthBar password={password} />}
        </div>

        <FloatingPasswordInput
          label="Confirm password"
          value={confirm}
          onChange={setConfirm}
          autoComplete="new-password"
          error={errors.confirm}
        />
      </div>

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Creating account…" : "Create account"}
      </Button>
    </form>
  );
}
