import { Button } from "@/components/ui/button";

export function SettingsFormFooter({ onSave, onCancel }) {
  return (
    <div className="flex items-center justify-end gap-2 pt-4 mt-2 border-t border-border">
      <Button variant="outline" size="sm" onClick={onCancel}>
        Cancel
      </Button>
      <Button size="sm" onClick={onSave}>
        Save changes
      </Button>
    </div>
  );
}
