import { useState } from "react";
import { Separator } from "@/components/ui/separator";
import { SettingsToggleRow } from "./SettingsToggleRow";
import { SettingsSectionLabel } from "./SettingsSectionLabel";
import { SettingsFormFooter } from "./SettingsFormFooter";

function AlertRow({ label, desc, defaultValue, unit }) {
  const [val, setVal] = useState(defaultValue);
  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-medium text-foreground">{label}</span>
        <span className="text-xs text-muted-foreground">{desc}</span>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <input
          type="number"
          value={val}
          onChange={e => setVal(e.target.value)}
          className="h-8 w-20 rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm text-right outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-input/30"
        />
        <span className="text-xs text-muted-foreground w-8">{unit}</span>
      </div>
    </div>
  );
}

export function AlertsSection({ onSave, onCancel }) {
  return (
    <div className="flex flex-col gap-2">
      <SettingsSectionLabel>Stock thresholds</SettingsSectionLabel>
      <AlertRow
        label="Low stock warning"
        desc="Show warning badge when stock falls below this number"
        defaultValue={20}
        unit="units"
      />
      <AlertRow
        label="Critical stock level"
        desc="Trigger urgent alert and flag product for reorder"
        defaultValue={5}
        unit="units"
      />

      <Separator className="my-3" />

      <SettingsSectionLabel>Notifications</SettingsSectionLabel>
      <SettingsToggleRow
        label="In-app alerts"
        desc="Show badge counter on the Inventory sidebar item"
        defaultChecked
      />
      <SettingsToggleRow
        label="Warn cashier at checkout"
        desc="Show low-stock warning when adding item to cart"
        defaultChecked
      />
      <SettingsToggleRow
        label="Block sale when stock is zero"
        desc="Prevent adding out-of-stock items to the cart"
        defaultChecked
      />

      <SettingsFormFooter onSave={onSave} onCancel={onCancel} />
    </div>
  );
}
