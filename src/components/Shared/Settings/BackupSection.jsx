import { Button } from "@/components/ui/button";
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

function BackupCard({ icon, title, desc, btnLabel, btnVariant = "outline", onClick }) {
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-border p-4">
      <span className="text-2xl">{icon}</span>
      <span className="text-sm font-semibold text-foreground">{title}</span>
      <span className="text-xs text-muted-foreground flex-1">{desc}</span>
      <Button variant={btnVariant} size="sm" className="w-fit mt-1" onClick={onClick}>
        {btnLabel}
      </Button>
    </div>
  );
}

export function BackupSection({ onSave, onCancel, onToast }) {
  return (
    <div className="flex flex-col gap-2">
      <SettingsSectionLabel>Quick actions</SettingsSectionLabel>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-1">
        <BackupCard
          icon="💾"
          title="Manual backup"
          desc="Download a full snapshot of the database right now"
          btnLabel="Download backup"
          btnVariant="default"
          onClick={() => onToast?.("Backup downloaded!")}
        />
        <BackupCard
          icon="📊"
          title="Export to CSV"
          desc="Export sales, products, customers or inventory"
          btnLabel="Export CSV"
          onClick={() => onToast?.("CSV exported!")}
        />
      </div>

      <Separator className="my-3" />

      <SettingsSectionLabel>Auto backup schedule</SettingsSectionLabel>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SettingsField label="Frequency">
          <Select defaultValue="weekly">
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="daily">Daily</SelectItem>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="off">Disabled</SelectItem>
            </SelectContent>
          </Select>
        </SettingsField>
        <SettingsField label="Destination">
          <Select defaultValue="local">
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="local">Local download</SelectItem>
              <SelectItem value="drive">Google Drive</SelectItem>
              <SelectItem value="email">Email attachment</SelectItem>
            </SelectContent>
          </Select>
        </SettingsField>
      </div>

      <SettingsToggleRow
        label="Email backup confirmation"
        desc="Send confirmation email after each successful backup"
        defaultChecked
      />

      <SettingsFormFooter onSave={onSave} onCancel={onCancel} />
    </div>
  );
}
