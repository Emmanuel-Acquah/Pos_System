import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SettingsField } from "./SettingsField";
import { SettingsFormFooter } from "./SettingsFormFooter";

export function StoreSection({ onSave, onCancel }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SettingsField label="Store name">
          <Input defaultValue="ShopPOS — Kumasi Branch" />
        </SettingsField>
        <SettingsField label="Business registration no.">
          <Input defaultValue="BRN-GH-20240012" />
        </SettingsField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SettingsField label="Phone number">
          <Input defaultValue="0244 000 111" />
        </SettingsField>
        <SettingsField label="Email address">
          <Input type="email" defaultValue="info@shoppos.gh" />
        </SettingsField>
      </div>

      <SettingsField label="Store address">
        <Input defaultValue="123 Adum Road, Kumasi, Ashanti Region" />
      </SettingsField>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SettingsField label="VAT registration no.">
          <Input defaultValue="VAT-GH-12345" />
        </SettingsField>
        <SettingsField label="Currency">
          <Select defaultValue="ghs">
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ghs">GH₵ — Ghanaian Cedi</SelectItem>
              <SelectItem value="usd">$ — US Dollar</SelectItem>
              <SelectItem value="eur">€ — Euro</SelectItem>
            </SelectContent>
          </Select>
        </SettingsField>
      </div>

      <SettingsFormFooter onSave={onSave} onCancel={onCancel} />
    </div>
  );
}
