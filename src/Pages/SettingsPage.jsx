import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  Building2,
  BadgePercent,
  Printer,
  ShieldCheck,
  Shield,
  Bell,
  HardDrive,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { StoreSection }    from "@/components/Shared/Settings/StoreSection";
import { TaxSection }      from "@/components/Shared/Settings/TaxSection";
import { ReceiptSection }  from "@/components/Shared/Settings/ReceiptSection";
import { RolesSection }    from "@/components/Shared/Settings/RolesSection";
import { SecuritySection } from "@/components/Shared/Settings/SecuritySection";
import { AlertsSection }   from "@/components/Shared/Settings/AlertsSection";
import { BackupSection }   from "@/components/Shared/Settings/BackupSection";

// ─── Badge variant styles ─────────────────────────────────────────────────────

const badgeStyles = {
  admin:   "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  manager: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  all:     "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
};

// ─── Accordion config ─────────────────────────────────────────────────────────

const ACCORDION_ITEMS = [
  {
    id: "store",
    Icon: Building2,
    iconColor: "text-indigo-500",
    title: "Store Information",
    desc: "Store name, address, VAT number and currency",
    badge: { variant: "admin", text: "Admin only" },
  },
  {
    id: "tax",
    Icon: BadgePercent,
    iconColor: "text-amber-500",
    title: "Tax & Pricing",
    desc: "VAT rate, discount limits and pricing rules",
    badge: { variant: "admin", text: "Admin only" },
  },
  {
    id: "receipt",
    Icon: Printer,
    iconColor: "text-teal-500",
    title: "Receipt Settings",
    desc: "Header, footer, paper size and print behaviour",
    badge: { variant: "manager", text: "Admin & Manager" },
  },
  {
    id: "roles",
    Icon: ShieldCheck,
    iconColor: "text-rose-500",
    title: "Roles & Permissions",
    desc: "Control what each role can access in the system",
    badge: { variant: "admin", text: "Admin only" },
  },
  {
    id: "security",
    Icon: Shield,
    iconColor: "text-violet-500",
    title: "Security",
    desc: "Session timeouts, PIN requirements and password change",
    badge: { variant: "all", text: "All roles" },
  },
  {
    id: "alerts",
    Icon: Bell,
    iconColor: "text-orange-500",
    title: "Inventory Alerts",
    desc: "Low stock thresholds and notification preferences",
    badge: { variant: "manager", text: "Admin & Manager" },
  },
  {
    id: "backup",
    Icon: HardDrive,
    iconColor: "text-emerald-500",
    title: "Backup & Data",
    desc: "Export data, manual backup and auto-backup schedule",
    badge: { variant: "admin", text: "Admin only" },
  },
];

// ─── Toast ────────────────────────────────────────────────────────────────────

function Toast({ message, visible }) {
  return (
    <div
      className={cn(
        "fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-lg border border-border bg-popover px-4 py-3 text-sm font-medium text-foreground shadow-lg transition-all duration-300",
        visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0 pointer-events-none"
      )}
    >
      <span className="h-2 w-2 rounded-full bg-primary shrink-0" />
      {message}
    </div>
  );
}

// ─── Main Settings Page ───────────────────────────────────────────────────────

export default function SettingsPage() {
  const [toast, setToast] = useState({ visible: false, message: "" });

  function showToast(msg) {
    setToast({ visible: true, message: msg });
  }

  useEffect(() => {
    if (!toast.visible) return;
    const t = setTimeout(() => setToast(s => ({ ...s, visible: false })), 2400);
    return () => clearTimeout(t);
  }, [toast.visible, toast.message]);

  function handleSave(section) {
    const labels = {
      store:    "Store info",
      tax:      "Tax settings",
      receipt:  "Receipt settings",
      roles:    "Permissions",
      security: "Security settings",
      alerts:   "Alert settings",
      backup:   "Backup settings",
    };
    showToast(`${labels[section] ?? "Settings"} saved successfully`);
  }

  function handleCancel() {
    showToast("Changes discarded");
  }

  const sectionContent = {
    store:    <StoreSection    onSave={() => handleSave("store")}    onCancel={handleCancel} />,
    tax:      <TaxSection      onSave={() => handleSave("tax")}      onCancel={handleCancel} />,
    receipt:  <ReceiptSection  onSave={() => handleSave("receipt")}  onCancel={handleCancel} />,
    roles:    <RolesSection    onSave={() => handleSave("roles")}    onCancel={handleCancel} />,
    security: <SecuritySection onSave={() => handleSave("security")} onCancel={handleCancel} />,
    alerts:   <AlertsSection   onSave={() => handleSave("alerts")}   onCancel={handleCancel} />,
    backup:   <BackupSection   onSave={() => handleSave("backup")}   onCancel={handleCancel} onToast={showToast} />,
  };

  return (
    <div className="flex flex-col gap-6 p-4 sm:p-6 max-w-3xl">
      {/* Page header */}
      <div>
        <h2 className="text-lg font-semibold text-foreground">Settings</h2>
        <p className="text-sm text-muted-foreground mt-0.5">
          Manage your store configuration, tax rules, and system preferences.
        </p>
      </div>

      {/* Accordion — flat list, separated by lines */}
      <Accordion type="single" collapsible defaultValue="store">
        {ACCORDION_ITEMS.map(({ id, Icon, iconColor, title, desc, badge }) => (
          <AccordionItem key={id} value={id}>
            <AccordionTrigger className="py-4 hover:no-underline hover:bg-transparent group **:data-[slot=accordion-trigger-icon]:hidden">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <Icon className={cn("h-4 w-4 shrink-0", iconColor)} />

                <div className="flex flex-col items-start gap-0.5 min-w-0">
                  <span className="text-sm font-medium text-foreground leading-none">
                    {title}
                  </span>
                  <span className="text-xs text-muted-foreground leading-none hidden sm:block mt-0.5">
                    {desc}
                  </span>
                </div>

                <div className="ml-auto flex items-center gap-3 shrink-0">
                  <span
                    className={cn(
                      "hidden sm:inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
                      badgeStyles[badge.variant]
                    )}
                  >
                    {badge.text}
                  </span>
                  {/* Chevron */}
                  <svg
                    className="h-4 w-4 text-muted-foreground transition-transform duration-200 group-aria-expanded:rotate-180"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="M4 6l4 4 4-4" />
                  </svg>
                </div>
              </div>
            </AccordionTrigger>

            <AccordionContent className="pb-4 pt-0">
              {sectionContent[id]}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <Toast message={toast.message} visible={toast.visible} />
    </div>
  );
}
