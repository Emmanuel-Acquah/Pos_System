import { useState, useRef } from "react";
import {
  X, Upload, Tag, Box, DollarSign,
  Barcode, CheckCircle2, Package,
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

// ─── Constants ────────────────────────────────────────────────────────────────

const CATEGORIES = [
  "Food & Drinks", "Electronics", "Household",
  "Personal Care", "Clothing", "Stationery", "Other",
];

const UNITS = ["Pieces", "Kg", "Grams", "Litres", "Packs", "Boxes", "Cartons", "Bags"];

const INITIAL = {
  name: "", category: "", description: "", image: null,
  sellingPrice: "", costPrice: "", vatApplicable: true,
  stockQty: "", lowStockThreshold: "20", unit: "Pieces",
  barcode: "", supplier: "",
};

// ─── Field wrapper ────────────────────────────────────────────────────────────

function Field({ label, required, hint, error, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-foreground">
        {label}
        {required && <span className="text-destructive ml-0.5">*</span>}
      </label>
      {children}
      {error  && <span className="text-[11px] text-destructive">{error}</span>}
      {!error && hint && <span className="text-[11px] text-muted-foreground">{hint}</span>}
    </div>
  );
}

// ─── Toggle row ───────────────────────────────────────────────────────────────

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

// ─── Section header ───────────────────────────────────────────────────────────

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

// ─── Image uploader ───────────────────────────────────────────────────────────

function ImageUploader({ preview, onChange }) {
  const ref = useRef();

  function handleFile(file) {
    if (!file || !file.type.startsWith("image/")) return;
    onChange(URL.createObjectURL(file));
  }

  return (
    <div
      onClick={() => ref.current.click()}
      onDragOver={e => e.preventDefault()}
      onDrop={e => { e.preventDefault(); handleFile(e.dataTransfer.files[0]); }}
      className={cn(
        "relative flex h-28 w-28 shrink-0 cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-border transition-colors hover:border-primary/60 hover:bg-muted/40",
        preview && "border-solid"
      )}
    >
      <input
        ref={ref} type="file" accept="image/*" className="hidden"
        onChange={e => handleFile(e.target.files[0])}
      />
      {preview ? (
        <>
          <img src={preview} alt="Product" className="h-full w-full rounded-xl object-cover" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-xl bg-black/40 opacity-0 hover:opacity-100 transition-opacity">
            <Upload className="h-4 w-4 text-white" />
            <span className="text-[10px] text-white font-medium">Change</span>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center gap-1.5 px-2 text-center pointer-events-none">
          <Upload className="h-5 w-5 text-muted-foreground" />
          <span className="text-[10px] text-muted-foreground leading-tight">
            Click or drag image
          </span>
        </div>
      )}
    </div>
  );
}

// ─── Validation ───────────────────────────────────────────────────────────────

function validate(form) {
  const e = {};
  if (!form.name.trim())    e.name         = "Product name is required";
  if (!form.category)       e.category     = "Please select a category";
  if (!form.sellingPrice)   e.sellingPrice = "Selling price is required";
  else if (isNaN(form.sellingPrice) || +form.sellingPrice <= 0)
    e.sellingPrice = "Enter a valid price";
  if (form.stockQty === "") e.stockQty     = "Stock quantity is required";
  else if (isNaN(form.stockQty) || +form.stockQty < 0)
    e.stockQty = "Enter a valid quantity";
  return e;
}

// ─── Main modal ───────────────────────────────────────────────────────────────

export default function AddProductForm({ open, onClose, onSave }) {
  const [form, setForm]       = useState(INITIAL);
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);
  const [saved, setSaved]     = useState(false);

  if (!open) return null;

  function set(key, val) {
    setForm(f => ({ ...f, [key]: val }));
    if (errors[key]) setErrors(e => ({ ...e, [key]: undefined }));
  }

  function generateBarcode() {
    set("barcode", "89" + Math.random().toString().slice(2, 13).padEnd(11, "0"));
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
            <Package className="h-4 w-4 text-primary" />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-foreground">Add new product</h2>
            <p className="text-[11px] text-muted-foreground">
              Fill in the details to add to inventory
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
                <p className="text-base font-semibold text-foreground">Product added!</p>
                <p className="text-sm text-muted-foreground mt-1">
                  <strong>{form.name}</strong> has been added to your inventory.
                </p>
              </div>
            </div>
          ) : (
            <form id="add-product-form" onSubmit={handleSubmit} noValidate
              className="flex flex-col gap-6">

              {/* Basic information */}
              <Section icon={Tag} title="Basic information">
                <div className="flex gap-4">
                  <ImageUploader preview={form.image} onChange={v => set("image", v)} />
                  <div className="flex flex-1 flex-col gap-3">
                    <Field label="Product name" required error={errors.name}>
                      <Input
                        placeholder="e.g. Indomie Noodles"
                        value={form.name}
                        onChange={e => set("name", e.target.value)}
                      />
                    </Field>
                    <Field label="Category" required error={errors.category}>
                      <Select value={form.category} onValueChange={v => set("category", v)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent>
                          {CATEGORIES.map(c => (
                            <SelectItem key={c} value={c}>{c}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </Field>
                  </div>
                </div>
                <Field label="Description" hint="Optional — brief product description">
                  <textarea
                    placeholder="Describe the product..."
                    rows={2}
                    value={form.description}
                    onChange={e => set("description", e.target.value)}
                    className="w-full resize-none rounded-md border border-input bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus:border-ring transition-colors"
                  />
                </Field>
              </Section>

              <Separator />

              {/* Pricing */}
              <Section icon={DollarSign} title="Pricing">
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Selling price (GH₵)" required
                    hint="Price the customer pays" error={errors.sellingPrice}>
                    <Input
                      type="number" min="0" step="0.01" placeholder="0.00"
                      value={form.sellingPrice}
                      onChange={e => set("sellingPrice", e.target.value)}
                    />
                  </Field>
                  <Field label="Cost price (GH₵)" hint="What you paid the supplier">
                    <Input
                      type="number" min="0" step="0.01" placeholder="0.00"
                      value={form.costPrice}
                      onChange={e => set("costPrice", e.target.value)}
                    />
                  </Field>
                </div>
                <ToggleRow
                  label="VAT applicable"
                  desc="Apply 15% VAT to this product at checkout"
                  checked={form.vatApplicable}
                  onChange={v => set("vatApplicable", v)}
                />
              </Section>

              <Separator />

              {/* Inventory */}
              <Section icon={Box} title="Inventory & stock">
                <div className="grid grid-cols-3 gap-4">
                  <Field label="Stock quantity" required error={errors.stockQty}>
                    <Input
                      type="number" min="0" placeholder="0"
                      value={form.stockQty}
                      onChange={e => set("stockQty", e.target.value)}
                    />
                  </Field>
                  <Field label="Low stock threshold" hint="Alert when below this">
                    <Input
                      type="number" min="0" placeholder="20"
                      value={form.lowStockThreshold}
                      onChange={e => set("lowStockThreshold", e.target.value)}
                    />
                  </Field>
                  <Field label="Unit of measurement">
                    <Select value={form.unit} onValueChange={v => set("unit", v)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {UNITS.map(u => (
                          <SelectItem key={u} value={u}>{u}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                </div>
              </Section>

              <Separator />

              {/* Identification */}
              <Section icon={Barcode} title="Identification">
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Barcode / SKU" hint="Leave empty to auto-generate">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Scan or type barcode"
                        value={form.barcode}
                        onChange={e => set("barcode", e.target.value)}
                        className="flex-1"
                      />
                      <Button
                        type="button" variant="outline" size="sm"
                        onClick={generateBarcode}
                        className="shrink-0 text-xs"
                      >
                        Auto
                      </Button>
                    </div>
                  </Field>
                  <Field label="Supplier" hint="Who supplies this product">
                    <Input
                      placeholder="e.g. Unilever Ghana"
                      value={form.supplier}
                      onChange={e => set("supplier", e.target.value)}
                    />
                  </Field>
                </div>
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
              <Button type="submit" form="add-product-form" size="sm" disabled={loading}>
                {loading ? "Saving…" : "Add product"}
              </Button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
