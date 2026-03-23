import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { SettingsField } from "./SettingsField";
import { SettingsToggleRow } from "./SettingsToggleRow";
import { SettingsSectionLabel } from "./SettingsSectionLabel";
import { SettingsFormFooter } from "./SettingsFormFooter";

export function TaxSection({ onSave, onCancel }) {
  return (
    <div className="flex flex-col gap-2">
      <SettingsSectionLabel>VAT configuration</SettingsSectionLabel>
      <SettingsToggleRow
        label="Enable VAT on all sales"
        desc="Automatically add VAT to every transaction"
        defaultChecked
      />
      <SettingsToggleRow
        label="Show VAT breakdown on receipt"
        desc="Print subtotal and VAT as separate lines"
        defaultChecked
      />

      <Separator className="my-3" />

      <SettingsSectionLabel>Tax rates</SettingsSectionLabel>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SettingsField label="Standard VAT rate (%)" hint="Applied to all taxable items">
          <Input type="number" defaultValue={15} />
        </SettingsField>
        <SettingsField label="COVID-19 levy (%)" hint="Ghana Health Levy">
          <Input type="number" defaultValue={1} />
        </SettingsField>
      </div>

      <Separator className="my-3" />

      <SettingsSectionLabel>Discount limits</SettingsSectionLabel>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SettingsField
          label="Max discount — cashier (%)"
          hint="Above this, manager approval is required"
        >
          <Input type="number" defaultValue={5} />
        </SettingsField>
        <SettingsField
          label="Max discount — manager (%)"
          hint="Admin can override any limit"
        >
          <Input type="number" defaultValue={20} />
        </SettingsField>
      </div>
      <SettingsToggleRow
        label="Require PIN for discounts"
        desc="Cashier must get supervisor PIN before applying any discount"
        defaultChecked
      />

      <SettingsFormFooter onSave={onSave} onCancel={onCancel} />
    </div>
  );
}
