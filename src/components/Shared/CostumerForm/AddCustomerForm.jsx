import { useState } from "react";
import {
  X, User, MapPin, Star, FileText, CheckCircle2, UserPlus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SwitchToggleRow } from "@/components/Shared/SwitchToggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Select, SelectContent, SelectItem,
  SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// ─── Constants ────────────────────────────────────────────────────────────────

const GHANA_REGIONS = [
  "Greater Accra", "Ashanti", "Western", "Eastern",
  "Central", "Volta", "Northern", "Upper East",
  "Upper West", "Brong-Ahafo", "Western North",
  "Ahafo", "Bono East", "Oti", "North East", "Savannah",
];

const AVATAR_COLORS = [
  "bg-blue-500/15 text-blue-600 dark:text-blue-400",
  "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  "bg-rose-500/15 text-rose-600 dark:text-rose-400",
  "bg-violet-500/15 text-violet-600 dark:text-violet-400",
];

const INITIAL = {
  name: "", phone: "", email: "", gender: "",
  city: "", region: "",
  loyaltyPoints: "0", loyaltyEnabled: true,
  notes: "",
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getInitials(name) {
  if (!name.trim()) return "?";
  const parts = name.trim().split(" ").filter(Boolean);
  return parts.length === 1
    ? parts[0][0].toUpperCase()
    : (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function pickColorClass(name) {
  if (!name.trim()) return AVATAR_COLORS[0];
  return AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];
}

function validate(form) {
  const e = {};
  if (!form.name.trim()) e.name = "Full name is required";
  if (!form.phone.trim()) e.phone = "Phone number is required";
  else if (!/^[0-9\s+\-()]{7,15}$/.test(form.phone.trim()))
    e.phone = "Enter a valid phone number";
  if (form.email && !/\S+@\S+\.\S+/.test(form.email))
    e.email = "Enter a valid email address";
  if (form.loyaltyPoints && (isNaN(form.loyaltyPoints) || +form.loyaltyPoints < 0))
    e.loyaltyPoints = "Points must be 0 or more";
  return e;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function Field({ label, required, hint, error, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-xs font-medium text-foreground">
          {label}
          {required && <span className="text-destructive ml-0.5">*</span>}
        </label>
      )}
      {children}
      {error   && <span className="text-[11px] text-destructive">{error}</span>}
      {!error && hint && <span className="text-[11px] text-muted-foreground">{hint}</span>}
    </div>
  );
}

function Section({ icon: Icon, title, children }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Icon className="h-3.5 w-3.5 text-muted-foreground" />
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          {title}
        </span>
      </div>
      {children}
    </div>
  );
}

// ToggleRow replaced by shared SwitchToggleRow
function ToggleRow({ label, desc, checked, onChange }) {
  return (
    <SwitchToggleRow
      label={label}
      desc={desc}
      checked={checked}
      onCheckedChange={onChange}
    />
  );
}

// ─── Live preview card ────────────────────────────────────────────────────────

function CustomerPreview({ name, phone, email, loyaltyEnabled }) {
  const initials = getInitials(name);
  const colorClass = pickColorClass(name);
  return (
    <div className="flex items-center gap-3 rounded-xl bg-muted/40 border border-border px-4 py-3">
      <Avatar className="h-10 w-10">
        <AvatarFallback className={cn("text-sm font-bold", colorClass)}>
          {initials}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-foreground truncate">
          {name || <span className="text-muted-foreground font-normal">Customer name</span>}
        </p>
        <p className="text-[11px] text-muted-foreground truncate">
          {phone || "Phone not set"}
          {email ? ` · ${email}` : ""}
        </p>
      </div>
      {loyaltyEnabled && (
        <div className="flex items-center gap-1 text-[11px] text-amber-500 shrink-0">
          <Star className="h-3 w-3 fill-amber-400 stroke-amber-400" />
          <span>Loyalty</span>
        </div>
      )}
    </div>
  );
}

// ─── Main modal ───────────────────────────────────────────────────────────────

export default function AddCustomerForm({ open, onClose, onSave }) {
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
    await new Promise(r => setTimeout(r, 1100));
    setLoading(false);
    setSaved(true);
    onSave?.(form);
    setTimeout(() => { setSaved(false); setForm(INITIAL); onClose?.(); }, 1800);
  }

  function handleClose() {
    setForm(INITIAL);
    setErrors({});
    setSaved(false);
    onClose?.();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={e => { if (e.target === e.currentTarget) handleClose(); }}
    >
      <div className="relative flex w-full max-w-2xl flex-col rounded-2xl bg-background shadow-2xl max-h-[90vh]">

        {/* Header */}
        <div className="flex items-center gap-3 border-b border-border px-6 py-4 shrink-0">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <UserPlus className="h-4 w-4 text-primary" />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-foreground">Register new customer</h2>
            <p className="text-[11px] text-muted-foreground">
              Add a customer to the loyalty database
            </p>
          </div>
          <button
            onClick={handleClose}
            className="ml-auto rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {saved ? (
            <div className="flex flex-col items-center gap-4 py-10 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30">
                <CheckCircle2 className="h-7 w-7 text-emerald-600 dark:text-emerald-400" />
              </span>
              <div>
                <p className="text-base font-semibold text-foreground">Customer registered!</p>
                <p className="text-sm text-muted-foreground mt-1">
                  <strong>{form.name}</strong> has been added to your customer database.
                  {form.loyaltyEnabled && " They are now enrolled in the loyalty program."}
                </p>
              </div>
            </div>
          ) : (
            <form id="add-customer-form" onSubmit={handleSubmit} noValidate
              className="flex flex-col gap-6">

              {/* Live preview */}
              <CustomerPreview
                name={form.name}
                phone={form.phone}
                email={form.email}
                loyaltyEnabled={form.loyaltyEnabled}
              />

              {/* Personal information */}
              <Section icon={User} title="Personal information">
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Full name" required error={errors.name}>
                    <Input
                      placeholder="e.g. Kofi Mensah"
                      value={form.name}
                      onChange={e => set("name", e.target.value)}
                      autoComplete="name"
                    />
                  </Field>
                  <Field label="Phone number" required error={errors.phone}>
                    <Input
                      placeholder="0244 000 111"
                      value={form.phone}
                      onChange={e => set("phone", e.target.value)}
                      autoComplete="tel"
                    />
                  </Field>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Email address" hint="Optional" error={errors.email}>
                    <Input
                      type="email"
                      placeholder="kofi@email.com"
                      value={form.email}
                      onChange={e => set("email", e.target.value)}
                      autoComplete="email"
                    />
                  </Field>
                  <Field label="Gender">
                    <Select value={form.gender} onValueChange={v => set("gender", v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Prefer not to say" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="prefer-not">Prefer not to say</SelectItem>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                </div>
              </Section>

              <Separator />

              {/* Address */}
              <Section icon={MapPin} title="Address">
                <div className="grid grid-cols-2 gap-4">
                  <Field label="City / Town" hint="Optional">
                    <Input
                      placeholder="e.g. Kumasi"
                      value={form.city}
                      onChange={e => set("city", e.target.value)}
                    />
                  </Field>
                  <Field label="Region" hint="Optional">
                    <Select value={form.region} onValueChange={v => set("region", v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a region" />
                      </SelectTrigger>
                      <SelectContent>
                        {GHANA_REGIONS.map(r => (
                          <SelectItem key={r} value={r}>{r}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                </div>
              </Section>

              <Separator />

              {/* Loyalty program */}
              <Section icon={Star} title="Loyalty program">
                <ToggleRow
                  label="Enroll in loyalty program"
                  desc="Customer earns points with every purchase"
                  checked={form.loyaltyEnabled}
                  onChange={v => set("loyaltyEnabled", v)}
                />
                {form.loyaltyEnabled && (
                  <Field
                    label="Opening loyalty points"
                    hint="Set to 0 for new customers — use for migrated accounts"
                    error={errors.loyaltyPoints}
                  >
                    <Input
                      type="number"
                      min="0"
                      placeholder="0"
                      value={form.loyaltyPoints}
                      onChange={e => set("loyaltyPoints", e.target.value)}
                    />
                  </Field>
                )}
              </Section>

              <Separator />

              {/* Notes */}
              <Section icon={FileText} title="Additional notes">
                <Field hint="Optional — any special notes about this customer">
                  <textarea
                    placeholder="e.g. Prefers to be contacted by phone only…"
                    rows={3}
                    value={form.notes}
                    onChange={e => set("notes", e.target.value)}
                    className="w-full resize-none rounded-md border border-input bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus:border-ring transition-colors"
                  />
                </Field>
              </Section>

            </form>
          )}
        </div>

        {/* Footer */}
        {!saved && (
          <div className="flex items-center justify-between border-t border-border px-6 py-4 shrink-0">
            <span className="text-[11px] text-muted-foreground">
              <span className="text-destructive">*</span> Required fields
            </span>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={handleClose}>
                Cancel
              </Button>
              <Button type="submit" form="add-customer-form" size="sm" disabled={loading}>
                {loading ? "Saving…" : "Register customer"}
              </Button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
