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

export function SecuritySection({ onSave, onCancel }) {
  return (
    <div className="flex flex-col gap-2">
      <SettingsSectionLabel badge={{ variant: "admin", text: "Admin only" }}>
        Session settings
      </SettingsSectionLabel>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SettingsField label="Auto-logout — cashier">
          <Select defaultValue="15">
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="5">5 minutes</SelectItem>
              <SelectItem value="15">15 minutes</SelectItem>
              <SelectItem value="30">30 minutes</SelectItem>
            </SelectContent>
          </Select>
        </SettingsField>
        <SettingsField label="Auto-logout — manager">
          <Select defaultValue="30">
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="15">15 minutes</SelectItem>
              <SelectItem value="30">30 minutes</SelectItem>
              <SelectItem value="60">1 hour</SelectItem>
            </SelectContent>
          </Select>
        </SettingsField>
      </div>

      <SettingsToggleRow
        label="Require PIN for void / refund"
        desc="Cashier must get supervisor PIN to void any transaction"
        defaultChecked
      />
      <SettingsToggleRow
        label="Lock screen on idle"
        desc="Show PIN lock screen when session times out"
        defaultChecked
      />

      <Separator className="my-3" />

      <SettingsSectionLabel badge={{ variant: "all", text: "All roles" }}>
        Change password
      </SettingsSectionLabel>

      <SettingsField label="Current password">
        <Input type="password" placeholder="Enter current password" />
      </SettingsField>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SettingsField label="New password">
          <Input type="password" placeholder="New password" />
        </SettingsField>
        <SettingsField label="Confirm new password">
          <Input type="password" placeholder="Confirm password" />
        </SettingsField>
      </div>

      <SettingsFormFooter onSave={onSave} onCancel={onCancel} />
    </div>
  );
}
