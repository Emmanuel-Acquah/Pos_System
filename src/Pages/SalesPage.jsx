import React, { useState } from "react";
import { Eye, Search } from "lucide-react";
import { sales } from "@/components/Shared/Mockdata";
import StatusBadge from "@/components/Shared/StatusBadge";

const SalesPage = () => {
  const [search, setSearch] = useState("");

  const filtered = sales.filter((s) =>
    s.id.toLowerCase().includes(search.toLowerCase()) ||
    s.cashierName.toLowerCase().includes(search.toLowerCase()) ||
    s.customerName.toLowerCase().includes(search.toLowerCase()) ||
    s.paymentMethod.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5">

      {/* ── Toolbar ── */}
      <div className="relative w-72">
        <Search
          size={14}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by ID, cashier, customer…"
          className="w-full bg-card border border-border rounded-xl py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-blue-500 transition-colors"
        />
      </div>

      {/* ── Table ── */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h2 className="text-sm font-bold text-foreground">All Transactions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {["Transaction ID", "Date & Time", "Cashier", "Customer", "Items", "Subtotal", "Tax", "Total", "Payment", "Status", ""].map((h) => (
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
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-muted/30 transition-colors">

                  {/* Transaction ID */}
                  <td className="px-4 py-3 font-mono text-xs text-blue-600 dark:text-blue-400 whitespace-nowrap">
                    {s.id}
                  </td>

                  {/* Date & Time */}
                  <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">
                    {s.date} {s.time}
                  </td>

                  {/* Cashier */}
                  <td className="px-4 py-3 text-xs text-foreground whitespace-nowrap">
                    {s.cashierName}
                  </td>

                  {/* Customer */}
                  <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">
                    {s.customerName}
                  </td>

                  {/* Items count */}
                  <td className="px-4 py-3 text-xs text-foreground">
                    {s.items.length} {s.items.length === 1 ? "item" : "items"}
                  </td>

                  {/* Subtotal */}
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground whitespace-nowrap">
                    GH₵{s.subtotal.toFixed(2)}
                  </td>

                  {/* Tax */}
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground whitespace-nowrap">
                    GH₵{s.tax.toFixed(2)}
                  </td>

                  {/* Total */}
                  <td className="px-4 py-3 font-mono text-sm font-bold text-foreground whitespace-nowrap">
                    GH₵{s.total.toFixed(2)}
                  </td>

                  {/* Payment method */}
                  <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">
                    {s.paymentMethod}
                  </td>

                  {/* Status */}
                  <td className="px-4 py-3">
                    <StatusBadge status={s.status} />
                  </td>

                  {/* View */}
                  <td className="px-4 py-3">
                    <button className="flex items-center gap-1.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors">
                      <Eye size={12} /> View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="text-center text-sm text-muted-foreground py-16">
              No transactions match your search.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SalesPage;
