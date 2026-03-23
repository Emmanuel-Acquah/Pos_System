import { useState } from "react";
import { SettingsFormFooter } from "./SettingsFormFooter";

const INITIAL_PERMISSIONS = [
  { label: "Process sales",         manager: true,  cashier: true  },
  { label: "Apply discounts",       manager: true,  cashier: true  },
  { label: "Void transactions",     manager: true,  cashier: false },
  { label: "Add / edit products",   manager: true,  cashier: false },
  { label: "Delete products",       manager: false, cashier: false },
  { label: "Adjust stock manually", manager: true,  cashier: false },
  { label: "View all reports",      manager: true,  cashier: false },
  { label: "Manage users",          manager: false, cashier: false },
  { label: "Access settings",       manager: false, cashier: false },
];

export function RolesSection({ onSave, onCancel }) {
  const [perms, setPerms] = useState(INITIAL_PERMISSIONS);

  function toggle(index, role) {
    setPerms(p =>
      p.map((item, i) =>
        i === index ? { ...item, [role]: !item[role] } : item
      )
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              <th className="px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground">
                Permission
              </th>
              <th className="px-4 py-2.5 text-center text-xs font-semibold text-red-600 dark:text-red-400">
                Admin
              </th>
              <th className="px-4 py-2.5 text-center text-xs font-semibold text-amber-600 dark:text-amber-400">
                Manager
              </th>
              <th className="px-4 py-2.5 text-center text-xs font-semibold text-green-700 dark:text-green-400">
                Cashier
              </th>
            </tr>
          </thead>
          <tbody>
            {perms.map((p, i) => (
              <tr
                key={p.label}
                className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
              >
                <td className="px-4 py-2.5 text-sm text-foreground">{p.label}</td>
                <td className="px-4 py-2.5 text-center">
                  <span
                    title="Admin always has full access"
                    className="inline-flex items-center justify-center text-base"
                  >
                    🔒
                  </span>
                </td>
                <td className="px-4 py-2.5 text-center">
                  <input
                    type="checkbox"
                    checked={p.manager}
                    onChange={() => toggle(i, "manager")}
                    className="h-4 w-4 rounded border-border text-primary accent-primary cursor-pointer"
                  />
                </td>
                <td className="px-4 py-2.5 text-center">
                  <input
                    type="checkbox"
                    checked={p.cashier}
                    onChange={() => toggle(i, "cashier")}
                    className="h-4 w-4 rounded border-border text-primary accent-primary cursor-pointer"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="px-4 py-2.5 text-xs text-muted-foreground bg-muted/20 border-t border-border rounded-b-lg">
          🔒 Admin always has full access — this column cannot be changed
        </div>
      </div>
      <SettingsFormFooter onSave={onSave} onCancel={onCancel} />
    </div>
  );
}
