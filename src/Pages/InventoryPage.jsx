import React, { useState } from "react";
import { Package, AlertTriangle, DollarSign, Search, SlidersHorizontal } from "lucide-react";
import { products, lowStockProducts } from "@/components/Shared/Mockdata";
import StatCard from "@/components/Shared/StatCard";
import Badge from "@/components/Shared/Badge";
import { cn } from "@/lib/utils";

const stockValue = products.reduce((sum, p) => sum + p.costPrice * p.stock, 0);

const STOCK_FILTERS = [
  { key: "all",      label: "All products" },
  { key: "low",      label: "Low stock"    },
  { key: "normal",   label: "Normal"       },
];

const InventoryPage = () => {
  const [search, setSearch]           = useState("");
  const [stockFilter, setStockFilter] = useState("all");

  const visible = products.filter((p) => {
    const isLow = p.stock <= p.minStock;
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      stockFilter === "all" ||
      (stockFilter === "low"    &&  isLow) ||
      (stockFilter === "normal" && !isLow);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-5">

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Total Products"
          value={products.length}
          sub="Across all categories"
          icon={Package}
          colorClass="text-blue-600 dark:text-blue-400"
          bgClass="bg-blue-100 dark:bg-blue-900/30"
        />
        <StatCard
          label="Low Stock Items"
          value={lowStockProducts.length}
          sub="Need restocking"
          icon={AlertTriangle}
          colorClass="text-red-600 dark:text-red-400"
          bgClass="bg-red-100 dark:bg-red-900/30"
        />
        <StatCard
          label="Stock Value"
          value={`GH₵ ${stockValue.toLocaleString("en-GH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          sub="Based on cost price"
          icon={DollarSign}
          colorClass="text-green-600 dark:text-green-400"
          bgClass="bg-green-100 dark:bg-green-900/30"
        />
      </div>

      {/* ── Low stock alert banner ── */}
      {lowStockProducts.length > 0 && (
        <button
          onClick={() => setStockFilter(stockFilter === "low" ? "all" : "low")}
          className={cn(
            "flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors",
            stockFilter === "low"
              ? "bg-red-500/20 border-red-500/50"
              : "bg-red-500/10 border-red-500/30 hover:bg-red-500/15"
          )}
        >
          <AlertTriangle size={17} className="text-red-500 shrink-0" />
          <span className="flex-1 text-sm font-semibold text-red-600 dark:text-red-400">
            {lowStockProducts.length} product{lowStockProducts.length > 1 ? "s are" : " is"} running low on stock and need restocking.
          </span>
          <span className={cn(
            "shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full transition-colors",
            stockFilter === "low"
              ? "bg-red-500 text-white"
              : "bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400"
          )}>
            {stockFilter === "low" ? "Clear filter" : "Show only"}
          </span>
        </button>
      )}

      {/* ── Search + Filter bar ── */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or category…"
            className="w-full bg-card border border-border rounded-xl py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* Stock status pills */}
        <div className="flex items-center gap-1 bg-muted/50 border border-border rounded-xl p-1 self-start sm:self-auto">
          <SlidersHorizontal size={13} className="text-muted-foreground ml-1 mr-0.5 shrink-0" />
          {STOCK_FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setStockFilter(f.key)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap",
                stockFilter === f.key
                  ? f.key === "low"
                    ? "bg-red-500 text-white"
                    : "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {f.label}
              {f.key === "low" && (
                <span className={cn(
                  "ml-1.5 text-[10px] font-bold px-1 rounded",
                  stockFilter === "low" ? "bg-white/20 text-white" : "bg-red-100 dark:bg-red-900/40 text-red-500"
                )}>
                  {lowStockProducts.length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ── Inventory Table ── */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {["Product", "Category", "Current Stock", "Min Level", "Status", "Last Updated"].map((h) => (
                  <th
                    key={h}
                    className="text-left text-xs font-semibold text-muted-foreground px-4 py-3 whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {visible.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center text-sm text-muted-foreground py-14">
                    No products match your filter.
                  </td>
                </tr>
              ) : (
                visible.map((p) => {
                  const isLowStock = p.stock <= p.minStock;
                  const stockPct   = Math.min(100, Math.round((p.stock / (p.minStock * 10)) * 100));

                  return (
                    <tr
                      key={p.id}
                      className={cn(
                        "transition-colors",
                        isLowStock
                          ? "bg-red-500/5 hover:bg-red-500/10"
                          : "hover:bg-muted/30"
                      )}
                    >
                      {/* Product */}
                      <td className="px-4 py-3">
                        <div className="font-semibold text-foreground text-sm">{p.name}</div>
                        <div className="text-[11px] text-muted-foreground font-mono">{p.id}</div>
                      </td>

                      {/* Category */}
                      <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">
                        {p.category}
                      </td>

                      {/* Current stock + mini bar */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-20 h-1.5 bg-border rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${isLowStock ? "bg-red-500" : "bg-green-500"}`}
                              style={{ width: `${stockPct}%` }}
                            />
                          </div>
                          <span className={`text-sm font-bold ${isLowStock ? "text-red-500" : "text-foreground"}`}>
                            {p.stock}
                          </span>
                        </div>
                      </td>

                      {/* Min level */}
                      <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">
                        {p.minStock} units
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3">
                        <Badge
                          label={isLowStock ? "Low Stock" : "Normal"}
                          color={isLowStock ? "red" : "green"}
                        />
                      </td>

                      {/* Last updated */}
                      <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">
                        Mar 13, 2026
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Footer row count */}
        <div className="px-4 py-2.5 border-t border-border bg-muted/30">
          <span className="text-xs text-muted-foreground">
            Showing {visible.length} of {products.length} products
            {stockFilter === "low" && (
              <span className="ml-1 text-red-500 font-semibold">· Low stock filter active</span>
            )}
          </span>
        </div>
      </div>
    </div>
  );
};

export default InventoryPage;
