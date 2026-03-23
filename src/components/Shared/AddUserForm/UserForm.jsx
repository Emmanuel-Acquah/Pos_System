import { useState } from "react";
import { X, User, Mail, Phone, Lock, Check, Send } from "lucide-react";
import { SwitchToggleRow } from "@/components/Shared/SwitchToggle";
import { cn } from "@/lib/utils";

// ─── Role config ──────────────────────────────────────────────────────────────
const ROLES = [
  {
    value: "admin",
    label: "Admin",
    desc: "Full system access",
    color: "#a32d2d",
    bg: "rgba(226,75,74,0.08)",
    border: "#e24b4a",
    permissions: ["Manage users", "All reports", "System settings", "Full inventory"],
  },
  {
    value: "manager",
    label: "Manager",
    desc: "Operations & reports",
    color: "#854f0b",
    bg: "rgba(186,117,23,0.08)",
    border: "#ef9f27",
    permissions: ["View reports", "Approve discounts", "Stock management", "Process sales"],
  },
  {
    value: "cashier",
    label: "Cashier",
    desc: "POS terminal only",
    color: "#3b6d11",
    bg: "rgba(99,153,34,0.08)",
    border: "#639922",
    permissions: ["Process sales", "Apply discounts", "Print receipts", "Loyalty lookup"],
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function getInitials(name) {
  if (!name.trim()) return "?";
  const parts = name.trim().split(" ").filter(Boolean);
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
const AVATAR_COLORS = [
  { bg: "rgba(79,99,210,0.15)",  color: "#4f63d2" },
  { bg: "rgba(29,158,117,0.15)", color: "#0f6e56" },
  { bg: "rgba(186,117,23,0.15)", color: "#854f0b" },
  { bg: "rgba(212,83,126,0.15)", color: "#993556" },
];
function pickColor(name) {
  if (!name.trim()) return AVATAR_COLORS[0];
  return AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];
}

// ─── Field ────────────────────────────────────────────────────────────────────
function Field({ label, required, icon: Icon, error, hint, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-foreground">
        {label}{required && <span className="text-destructive ml-0.5">*</span>}
      </label>
      <div className={cn(
        "flex items-center gap-2 border rounded-xl px-3 py-2.5 bg-background transition-colors",
        error ? "border-destructive" : "border-border focus-within:border-primary"
      )}>
        {Icon && <Icon className="h-4 w-4 text-muted-foreground shrink-0" />}
        {children}
      </div>
      {error  && <p className="text-[11px] text-destructive">{error}</p>}
      {!error && hint && <p className="text-[11px] text-muted-foreground">{hint}</p>}
    </div>
  );
}

const inputCls = "flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground";


// ─── Role Selector ────────────────────────────────────────────────────────────
function RoleSelector({ selected, onChange }) {
  const role = ROLES.find(r => r.value === selected);
  return (
    <div className="flex flex-col gap-3">
      <label className="text-xs font-semibold text-foreground">
        Role <span className="text-destructive">*</span>
      </label>
      <div className="grid grid-cols-3 gap-2">
        {ROLES.map(r => (
          <button
            key={r.value}
            type="button"
            onClick={() => onChange(r.value)}
            style={selected === r.value ? { borderColor: r.border, background: r.bg } : {}}
            className={cn(
              "flex flex-col items-center gap-1 rounded-xl border py-3 px-2 text-center transition-all",
              selected !== r.value && "border-border hover:bg-muted/50"
            )}
          >
            <span className="text-xs font-bold" style={selected === r.value ? { color: r.color } : {}}>
              {r.label}
            </span>
            <span className="text-[10px] text-muted-foreground leading-tight">{r.desc}</span>
          </button>
        ))}
      </div>
      {role && (
        <div className="rounded-xl border p-3 flex flex-col gap-2" style={{ borderColor: role.border + "55" }}>
          <p className="text-[11px] font-semibold" style={{ color: role.color }}>{role.label} can</p>
          <div className="flex flex-wrap gap-1.5">
            {role.permissions.map(p => (
              <span
                key={p}
                className="flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full"
                style={{ color: role.color, background: role.bg }}
              >
                <Check className="h-2.5 w-2.5" /> {p}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── User preview ─────────────────────────────────────────────────────────────
function UserPreview({ name, email, phone, role, active }) {
  const { bg, color } = pickColor(name);
  const roleData = ROLES.find(r => r.value === role);
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/40 border border-border">
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold"
        style={{ background: bg, color }}
      >
        {getInitials(name)}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-foreground truncate">{name || "User name"}</p>
        <p className="text-[11px] text-muted-foreground truncate">{email || "Email not set"}</p>
        {phone && <p className="text-[11px] text-muted-foreground">{phone}</p>}
      </div>
      <div className="flex flex-col items-end gap-1 shrink-0">
        {roleData && (
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ color: roleData.color, background: roleData.bg }}>
            {roleData.label}
          </span>
        )}
        <span className={cn(
          "text-[10px] font-semibold px-2 py-0.5 rounded-full",
          active
            ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400"
            : "bg-muted text-muted-foreground"
        )}>
          {active ? "Active" : "Inactive"}
        </span>
      </div>
    </div>
  );
}

// ─── Validation ───────────────────────────────────────────────────────────────
function validate(form) {
  const e = {};
  if (!form.name.trim())                      e.name  = "Full name is required";
  if (!form.email)                            e.email = "Email address is required";
  else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email address";
  return e;
}

const INITIAL = {
  name: "", email: "", phone: "",
  role: "cashier",
  active: true,
  forcePasswordChange: true,
};

// ─── Main Modal ───────────────────────────────────────────────────────────────
export default function AddUserModal({ open, onClose, onSave }) {
  const [form, setForm]       = useState(INITIAL);
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);
  const [saved, setSaved]     = useState(false);

  if (!open) return null;

  function set(key, val) {
    setForm(f => ({ ...f, [key]: val }));
    if (errors[key]) setErrors(e => ({ ...e, [key]: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSaved(true);
    onSave?.(form);
    setTimeout(() => { setSaved(false); setForm(INITIAL); onClose?.(); }, 2200);
  }

  function handleClose() {
    setForm(INITIAL); setErrors({}); setSaved(false); onClose?.();
  }

  const savedRole = ROLES.find(r => r.value === form.role);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={e => e.target === e.currentTarget && handleClose()}
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-background border border-border shadow-2xl flex flex-col max-h-[90vh]">

        {/* ── Header ── */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 shrink-0">
            <User className="h-4.5 w-4.5 text-blue-600 dark:text-blue-400" />
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-foreground">Add new user</p>
            <p className="text-[11px] text-muted-foreground">Create a staff account — setup email will be sent</p>
          </div>
          <button
            onClick={handleClose}
            className="flex h-7 w-7 items-center justify-center rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* ── Scrollable body (form lives here) ── */}
        <div className="overflow-y-auto flex-1">
          {saved ? (
            <div className="flex flex-col items-center gap-4 text-center px-6 py-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/40">
                <Send className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              </span>
              <div>
                <h3 className="text-base font-bold text-foreground">Account created!</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  A setup link has been sent to{" "}
                  <strong className="text-foreground">{form.email}</strong>.
                </p>
              </div>
              <div className="w-full rounded-xl border border-border divide-y divide-border text-sm">
                {[
                  ["Name",   form.name,                                       null],
                  ["Role",   savedRole?.label,                                savedRole?.color],
                  ["Status", form.active ? "Active" : "Inactive",             form.active ? "#1d9e75" : null],
                ].map(([key, val, color]) => (
                  <div key={key} className="flex justify-between px-4 py-2.5">
                    <span className="text-muted-foreground">{key}</span>
                    <span className="font-semibold" style={color ? { color } : {}}>{val}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <form
              id="add-user-form"
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-6 px-5 py-5"
            >
              {/* Preview */}
              <UserPreview
                name={form.name}
                email={form.email}
                phone={form.phone}
                role={form.role}
                active={form.active}
              />

              {/* Personal info */}
              <section className="flex flex-col gap-3">
                <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Personal information</p>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Full name" required icon={User} error={errors.name}>
                    <input className={inputCls} placeholder="e.g. Kofi Asante" value={form.name} onChange={e => set("name", e.target.value)} autoComplete="name" />
                  </Field>
                  <Field label="Phone number" icon={Phone} hint="Optional">
                    <input className={inputCls} placeholder="0244 000 111" value={form.phone} onChange={e => set("phone", e.target.value)} autoComplete="tel" />
                  </Field>
                </div>
                <Field label="Email address" required icon={Mail} error={errors.email} hint="The setup link will be sent here">
                  <input className={inputCls} type="email" placeholder="kofi@shoppos.gh" value={form.email} onChange={e => set("email", e.target.value)} autoComplete="email" />
                </Field>
              </section>

              {/* Role */}
              <section className="flex flex-col gap-3">
                <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Role & permissions</p>
                <RoleSelector selected={form.role} onChange={v => set("role", v)} />
              </section>

              {/* Access */}
              <section className="flex flex-col gap-0">
                <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Access settings</p>
                <SwitchToggleRow checked={form.active} onCheckedChange={v => set("active", v)} label="Account active" desc="Inactive accounts cannot log in to the system" />
                <div className="border-t border-border" />
                <SwitchToggleRow checked={form.forcePasswordChange} onCheckedChange={v => set("forcePasswordChange", v)} label="Force password change on first login" desc="User must set a new password after using the setup link" />
                <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-border bg-muted/30 px-3 py-2.5">
                  <Lock className="h-3.5 w-3.5 text-muted-foreground shrink-0 mt-0.5" />
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    No password is set by you. A secure setup link will be emailed so the user can create their own password privately.
                  </p>
                </div>
              </section>
            </form>
          )}
        </div>

        {/* ── Footer (outside scroll, always visible) ── */}
        {!saved && (
          <div className="flex items-center justify-between gap-3 px-5 py-4 border-t border-border shrink-0 bg-muted/20 rounded-b-2xl">
            <span className="text-[11px] text-muted-foreground">
              <span className="text-destructive">*</span> Required fields
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleClose}
                className="rounded-xl border border-border px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="add-user-form"
                disabled={loading}
                className={cn(
                  "flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-white transition-colors",
                  loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600"
                )}
              >
                {loading && <span className="h-3.5 w-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />}
                {loading ? "Creating…" : "Create account"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
