import React from "react";
import {
  TrendingUp,
  ShoppingCart,
  Package,
  AlertTriangle,
} from "lucide-react";
import {
  dashboardStats,
  sales,
  lowStockProducts,
} from "@/components/Shared/Mockdata";
import StatCard from "@/components/Shared/StatCard";
import StatusBadge from "@/components/Shared/StatusBadge";





const DashBoardPage = () => {
  const {
    todaySales,
    todayTransactions,
    todayItemsSold,
    lowStockCount,
    monthlySales,
    paymentMethodBreakdown,
  } = dashboardStats;

  const maxMonthly = Math.max(...monthlySales.map((m) => m.amount));

  // Show only the 6 most recent transactions
  const recentSales = [...sales].slice(0, 6);

  const paymentColors = {
    Cash: "bg-green-500",
    "Mobile Money": "bg-blue-500",
    Card: "bg-yellow-500",
  };
  const paymentTextColors = {
    Cash: "text-green-600 dark:text-green-400",
    "Mobile Money": "text-blue-600 dark:text-blue-400",
    Card: "text-yellow-600 dark:text-yellow-400",
  };

  return (
    <div className="space-y-6">

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Today's Sales"
          value={`GH₵ ${todaySales.toFixed(2)}`}
          sub="↑ 12% vs yesterday"
          icon={TrendingUp}
          colorClass="text-blue-600 dark:text-blue-400"
          bgClass="bg-blue-100 dark:bg-blue-900/30"
        />
        <StatCard
          label="Transactions"
          value={todayTransactions}
          sub="↑ 5 more than yesterday"
          icon={ShoppingCart}
          colorClass="text-green-600 dark:text-green-400"
          bgClass="bg-green-100 dark:bg-green-900/30"
        />
        <StatCard
          label="Products Sold"
          value={todayItemsSold}
          sub="Across 6 categories"
          icon={Package}
          colorClass="text-yellow-600 dark:text-yellow-400"
          bgClass="bg-yellow-100 dark:bg-yellow-900/30"
        />
        <StatCard
          label="Low Stock Alerts"
          value={lowStockCount}
          sub={`${lowStockProducts.map((p) => p.name.split(" ")[0]).slice(0, 2).join(", ")} & more`}
          icon={AlertTriangle}
          colorClass="text-red-600 dark:text-red-400"
          bgClass="bg-red-100 dark:bg-red-900/30"
        />
      </div>

      {/* ── Chart + Payment Methods ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Monthly Sales Bar Chart */}
        <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-6">
          <h2 className="text-sm font-bold text-foreground mb-5">Monthly Sales Revenue</h2>
          <div className="flex items-end gap-1.5 h-36">
            {monthlySales.map((m) => {
              const heightPct = Math.round((m.amount / maxMonthly) * 100);
              const isHighest = m.amount === maxMonthly;
              return (
                <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className={`w-full rounded-t transition-all duration-300 ${
                      isHighest
                        ? "bg-blue-500"
                        : "bg-blue-500/30 hover:bg-blue-500/60"
                    }`}
                    style={{ height: `${heightPct}%` }}
                    title={`GH₵ ${m.amount.toLocaleString()}`}
                  />
                  <span className="text-[9px] text-muted-foreground">{m.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-card border border-border rounded-2xl p-6">
          <h2 className="text-sm font-bold text-foreground mb-5">Payment Methods</h2>
          <div className="space-y-4">
            {paymentMethodBreakdown.map(({ method, percentage, amount }) => (
              <div key={method}>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-xs text-muted-foreground">{method}</span>
                  <span className={`text-xs font-bold ${paymentTextColors[method]}`}>
                    {percentage}%
                  </span>
                </div>
                <div className="h-1.5 bg-border rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${paymentColors[method]}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <div className="text-[10px] text-muted-foreground mt-1">
                  GH₵ {amount.toFixed(2)} today
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Recent Transactions ── */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h2 className="text-sm font-bold text-foreground mb-4">Recent Transactions</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                {["Transaction ID", "Date & Time", "Cashier", "Customer", "Items", "Total", "Method", "Status"].map(
                  (h) => (
                    <th
                      key={h}
                      className="text-left text-xs font-semibold text-muted-foreground pb-3 pr-4 whitespace-nowrap"
                    >
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {recentSales.map((s) => (
                <tr key={s.id} className="hover:bg-muted/40 transition-colors">
                  <td className="py-3 pr-4 font-mono text-xs text-blue-600 dark:text-blue-400 whitespace-nowrap">
                    {s.id}
                  </td>
                  <td className="py-3 pr-4 text-xs text-muted-foreground whitespace-nowrap">
                    {s.date} {s.time}
                  </td>
                  <td className="py-3 pr-4 text-xs text-foreground whitespace-nowrap">
                    {s.cashierName}
                  </td>
                  <td className="py-3 pr-4 text-xs text-foreground whitespace-nowrap">
                    {s.customerName}
                  </td>
                  <td className="py-3 pr-4 text-xs text-foreground">
                    {s.items.length} {s.items.length === 1 ? "item" : "items"}
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs font-bold text-foreground whitespace-nowrap">
                    GH₵{s.total.toFixed(2)}
                  </td>
                  <td className="py-3 pr-4 text-xs text-muted-foreground whitespace-nowrap">
                    {s.paymentMethod}
                  </td>
                  <td className="py-3">
                    <StatusBadge status={s.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashBoardPage;
