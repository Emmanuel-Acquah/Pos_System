import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SettingsField } from "./SettingsField";
import { SettingsToggleRow } from "./SettingsToggleRow";
import { SettingsSectionLabel } from "./SettingsSectionLabel";
import { SettingsFormFooter } from "./SettingsFormFooter";

export function ReceiptSection({ onSave, onCancel }) {
  return (
    <div className="flex flex-col gap-2">
      <SettingsSectionLabel>Receipt content</SettingsSectionLabel>

      <SettingsField label="Header message">
        <Input defaultValue="Welcome to ShopPOS — Kumasi" />
      </SettingsField>

      <SettingsField label="Footer message">
        <textarea
          rows={3}
          defaultValue="Thank you for shopping with us! Come again."
          className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none dark:bg-input/30"
        />
      </SettingsField>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SettingsField label="Paper size">
          <Select defaultValue="80mm">
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="80mm">80mm thermal roll</SelectItem>
              <SelectItem value="58mm">58mm thermal roll</SelectItem>
              <SelectItem value="a4">A4 paper</SelectItem>
            </SelectContent>
          </Select>
        </SettingsField>
        <SettingsField label="Copies per sale">
          <Select defaultValue="1">
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 copy</SelectItem>
              <SelectItem value="2">2 copies</SelectItem>
              <SelectItem value="3">3 copies</SelectItem>
            </SelectContent>
          </Select>
        </SettingsField>
      </div>

      <Separator className="my-3" />

      <SettingsSectionLabel>Print behaviour</SettingsSectionLabel>
      <SettingsToggleRow
        label="Auto-print after checkout"
        desc="Send to printer immediately when sale is confirmed"
        defaultChecked
      />
      <SettingsToggleRow
        label="Show cashier name on receipt"
        desc="Print the name of the cashier who processed the sale"
      />
      <SettingsToggleRow
        label="Show barcode on receipt"
        desc="Print transaction barcode for easy lookup"
        defaultChecked
      />

      <SettingsFormFooter onSave={onSave} onCancel={onCancel} />
    </div>
  );
}
