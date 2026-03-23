import React from "react";
import { TrendingUp, Package, BarChart2, Users, Download, FileText } from "lucide-react";

const REPORTS = [
  {
    title: "Daily Sales Report",
    desc: "Today's complete transaction summary",
    icon: TrendingUp,
    colorClass: "text-blue-600 dark:text-blue-400",
    bgClass: "bg-blue-500/10",
    btnClass: "bg-blue-500 hover:bg-blue-600",
  },
  {
    title: "Inventory Report",
    desc: "Stock levels and low stock alerts",
    icon: Package,
    colorClass: "text-green-600 dark:text-green-400",
    bgClass: "bg-green-500/10",
    btnClass: "bg-green-500 hover:bg-green-600",
  },
  {
    title: "Product Performance",
    desc: "Best and worst performing products",
    icon: BarChart2,
    colorClass: "text-yellow-600 dark:text-yellow-400",
    bgClass: "bg-yellow-500/10",
    btnClass: "bg-yellow-500 hover:bg-yellow-600",
  },
  {
    title: "Cashier Report",
    desc: "Individual cashier performance",
    icon: Users,
    colorClass: "text-red-600 dark:text-red-400",
    bgClass: "bg-red-500/10",
    btnClass: "bg-red-500 hover:bg-red-600",
  },
];

const ReportsPage = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    {REPORTS.map(({ title, desc, icon: Icon, colorClass, bgClass, btnClass }) => (
      <div
        key={title}
        className="bg-card border border-border rounded-2xl p-6 flex items-start gap-5 hover:border-blue-500/30 transition-colors"
      >
        {/* Icon */}
        <div className={`w-12 h-12 rounded-xl ${bgClass} flex items-center justify-center shrink-0`}>
          <Icon size={22} className={colorClass} />
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="text-sm font-bold text-foreground mb-1">{title}</div>
          <div className="text-xs text-muted-foreground mb-4">{desc}</div>
          <div className="flex gap-2">
            <button className={`flex items-center gap-1.5 ${btnClass} text-white text-xs font-bold px-3.5 py-2 rounded-lg transition-colors`}>
              <FileText size={13} /> Generate
            </button>
            <button className="flex items-center gap-1.5 bg-muted hover:bg-muted/80 border border-border text-muted-foreground text-xs font-semibold px-3.5 py-2 rounded-lg transition-colors">
              <Download size={13} /> Export CSV
            </button>
          </div>
        </div>
      </div>
    ))}
  </div>
);

export default ReportsPage;
