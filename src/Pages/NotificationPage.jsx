import { useState } from "react";
import {
  AlertTriangle, ShoppingCart, Package, Info,
  CheckCheck, Trash2, ChevronDown, Bell,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

// ─── Data ─────────────────────────────────────────────────────────────────────

const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    icon: AlertTriangle,
    iconColor: "text-red-500",
    iconBg: "bg-red-500/10",
    category: "Inventory",
    title: "Low stock alert — Indomie Noodles",
    summary: "Indomie Noodles is below the minimum level (4 left).",
    full: "Product: Indomie Noodles (70g)\nCurrent stock: 4 units\nMinimum level: 20 units\n\nThis product is critically low. Please raise a purchase order with your supplier to restock. Sales may be blocked at checkout if stock reaches zero, depending on your inventory settings.",
    time: "2 min ago",
    date: "Today",
    unread: true,
  },
  {
    id: 2,
    icon: ShoppingCart,
    iconColor: "text-blue-500",
    iconBg: "bg-blue-500/10",
    category: "Sales",
    title: "Sale completed — TXN-00423",
    summary: "Sale #TXN-00423 processed for GH₵ 87.50.",
    full: "Transaction ID: TXN-00423\nCashier: Ama Boateng\nTotal: GH₵ 87.50\nPayment method: Mobile Money (MTN)\nItems: 4 products\nTime: 9:42 AM\n\nThe transaction was completed successfully and a receipt was printed for the customer.",
    time: "18 min ago",
    date: "Today",
    unread: true,
  },
  {
    id: 3,
    icon: Package,
    iconColor: "text-amber-500",
    iconBg: "bg-amber-500/10",
    category: "Inventory",
    title: "Stock adjusted — Milo 400g",
    summary: "Milo 400g stock adjusted from 12 to 60 units.",
    full: "Product: Milo 400g\nAdjusted by: Kwame Asante (Admin)\nPrevious stock: 12 units\nNew stock: 60 units\nReason: Stock received from supplier (Nestlé Ghana)\nTimestamp: Today, 8:15 AM\n\nThis was a manual stock adjustment. The change has been logged in the audit trail.",
    time: "1 hr ago",
    date: "Today",
    unread: false,
  },
  {
    id: 4,
    icon: Info,
    iconColor: "text-violet-500",
    iconBg: "bg-violet-500/10",
    category: "System",
    title: "Auto-backup completed",
    summary: "Auto-backup completed and saved locally.",
    full: "Backup type: Full database snapshot\nDestination: Local download folder\nFile size: 2.4 MB\nTimestamp: Today, 6:00 AM\nStatus: Success\n\nYour scheduled weekly backup ran successfully. You can find the backup file in your configured download folder. No action is required.",
    time: "3 hrs ago",
    date: "Today",
    unread: false,
  },
  {
    id: 5,
    icon: ShoppingCart,
    iconColor: "text-blue-500",
    iconBg: "bg-blue-500/10",
    category: "Sales",
    title: "Daily sales summary — Mar 16",
    summary: "Yesterday's total sales: GH₵ 1,240.00 across 34 transactions.",
    full: "Date: Sunday, 16 March 2026\nTotal transactions: 34\nGross sales: GH₵ 1,240.00\nReturns/voids: GH₵ 45.00\nNet sales: GH₵ 1,195.00\nTop product: Fan Ice (28 units sold)\nTop cashier: Ama Boateng (GH₵ 620.00)\n\nFull report is available in the Sales → Reports section.",
    time: "Yesterday",
    date: "Yesterday",
    unread: false,
  },
  {
    id: 6,
    icon: AlertTriangle,
    iconColor: "text-red-500",
    iconBg: "bg-red-500/10",
    category: "Inventory",
    title: "Low stock alert — Fan Ice Vanilla",
    summary: "Fan Ice Vanilla dropped below the minimum level (2 left).",
    full: "Product: Fan Ice Vanilla (500ml)\nCurrent stock: 2 units\nMinimum level: 15 units\n\nThis product is at a critical level. Consider blocking checkout for this item or placing an urgent restock order. No automated reorder has been configured for this product.",
    time: "Yesterday",
    date: "Yesterday",
    unread: false,
  },
];

const CATEGORIES = ["All", "Inventory", "Sales", "System"];

// ─── Single notification row ──────────────────────────────────────────────────

function NotificationRow({ item, onMarkRead, onDelete }) {
  const [open, setOpen] = useState(false);
  const Icon = item.icon;

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <div className={cn(
        "rounded-xl border border-border transition-colors",
        item.unread ? "bg-primary/[0.03]" : "bg-card",
        open && "border-border"
      )}>
        {/* Trigger row */}
        <CollapsibleTrigger asChild>
          <button className="group flex w-full items-start gap-3 px-4 py-3.5 text-left">
            {/* Unread dot */}
            <span className={cn(
              "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full transition-colors",
              item.unread ? "bg-primary" : "bg-transparent"
            )} />

            {/* Icon */}
            <span className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
              item.iconBg
            )}>
              <Icon className={cn("h-4 w-4", item.iconColor)} />
            </span>

            {/* Text */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-semibold text-foreground leading-snug">
                  {item.title}
                </span>
                <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded-full">
                  {item.category}
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">
                {item.summary}
              </p>
              <p className="text-[10px] text-muted-foreground mt-1">{item.time}</p>
            </div>

            {/* Chevron */}
            <ChevronDown className={cn(
              "h-4 w-4 shrink-0 text-muted-foreground mt-1 transition-transform duration-200",
              open && "rotate-180"
            )} />
          </button>
        </CollapsibleTrigger>

        {/* Expanded content */}
        <CollapsibleContent>
          <div className="px-4 pb-4 ml-[52px]">
            <Separator className="mb-3" />
            <pre className="text-xs text-foreground whitespace-pre-wrap leading-relaxed font-sans">
              {item.full}
            </pre>
            <div className="flex items-center gap-2 mt-4">
              {item.unread && (
                <Button
                  variant="outline"
                  size="sm"
                  className="h-7 text-xs gap-1.5"
                  onClick={() => onMarkRead(item.id)}
                >
                  <CheckCheck className="h-3 w-3" />
                  Mark as read
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-xs gap-1.5 text-destructive hover:text-destructive hover:bg-destructive/10"
                onClick={() => onDelete(item.id)}
              >
                <Trash2 className="h-3 w-3" />
                Delete
              </Button>
            </div>
          </div>
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function NotificationPage() {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [activeCategory, setActiveCategory] = useState("All");

  const unreadCount = notifications.filter(n => n.unread).length;

  const filtered = notifications.filter(n =>
    activeCategory === "All" || n.category === activeCategory
  );

  // Group by date
  const grouped = filtered.reduce((acc, n) => {
    if (!acc[n.date]) acc[n.date] = [];
    acc[n.date].push(n);
    return acc;
  }, {});

  function markRead(id) {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, unread: false } : n)
    );
  }

  function markAllRead() {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  }

  function deleteNotif(id) {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }

  function clearAll() {
    setNotifications([]);
  }

  return (
    <div className="space-y-5 max-w-2xl">

      {/* ── Page header ── */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-foreground">Notifications</h2>
            {unreadCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-bold text-primary-foreground">
                {unreadCount}
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            {notifications.length} total · {unreadCount} unread
          </p>
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5" onClick={markAllRead}>
              <CheckCheck className="h-3.5 w-3.5" />
              Mark all read
            </Button>
          )}
          {notifications.length > 0 && (
            <Button
              variant="ghost" size="sm"
              className="h-8 text-xs gap-1.5 text-destructive hover:text-destructive hover:bg-destructive/10"
              onClick={clearAll}
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear all
            </Button>
          )}
        </div>
      </div>

      {/* ── Category filter ── */}
      <div className="flex items-center gap-2 flex-wrap">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-medium transition-colors",
              activeCategory === cat
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            )}
          >
            {cat}
            {cat === "All" && notifications.length > 0 && (
              <span className="ml-1.5 opacity-60">{notifications.length}</span>
            )}
            {cat !== "All" && (
              <span className="ml-1.5 opacity-60">
                {notifications.filter(n => n.category === cat).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── Grouped list ── */}
      {notifications.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-20 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
            <Bell className="h-5 w-5 text-muted-foreground" />
          </span>
          <div>
            <p className="text-sm font-semibold text-foreground">All caught up</p>
            <p className="text-xs text-muted-foreground mt-0.5">No notifications to show.</p>
          </div>
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-sm text-muted-foreground py-10 text-center">
          No notifications in this category.
        </p>
      ) : (
        Object.entries(grouped).map(([date, items]) => (
          <div key={date} className="flex flex-col gap-2">
            <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-1">
              {date}
            </p>
            {items.map(item => (
              <NotificationRow
                key={item.id}
                item={item}
                onMarkRead={markRead}
                onDelete={deleteNotif}
              />
            ))}
          </div>
        ))
      )}
    </div>
  );
}
