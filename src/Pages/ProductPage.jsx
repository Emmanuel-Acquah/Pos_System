import React, { useState } from "react";
import { Search, Plus, Pencil, Trash2 } from "lucide-react";
import { products } from "@/components/Shared/Mockdata";
import Badge from "@/components/Shared/Badge";
import AddProductForm from "@/components/Shared/ProductForm/AddProductForm";

const ProductPage = () => {
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5">

      {/* ── Toolbar ── */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative w-72">
          <Search
            size={14}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products…"
            className="w-full bg-card border border-border rounded-xl py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-blue-500 transition-colors"
          />
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-colors"
        >
          <Plus size={15} /> Add Product
        </button>
      </div>

      <AddProductForm
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={product => console.log("New product:", product)}
      />

      {/* ── Table ── */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {["Product", "Category", "Price", "Stock", "Barcode", "Status", "Actions"].map((h) => (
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
              {filtered.map((p) => {
                const isLowStock = p.stock <= p.minStock;
                return (
                  <tr key={p.id} className="hover:bg-muted/30 transition-colors">
                    {/* Product */}
                    <td className="px-4 py-3">
                      <div className="font-semibold text-foreground text-sm">{p.name}</div>
                      <div className="text-[11px] text-muted-foreground font-mono">{p.id}</div>
                    </td>

                    {/* Category */}
                    <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">
                      {p.category}
                    </td>

                    {/* Price */}
                    <td className="px-4 py-3 font-mono text-sm font-bold text-blue-600 dark:text-blue-400 whitespace-nowrap">
                      GH₵{p.price.toFixed(2)}
                    </td>

                    {/* Stock */}
                    <td className={`px-4 py-3 text-sm font-semibold whitespace-nowrap ${isLowStock ? "text-red-500" : "text-foreground"}`}>
                      {p.stock} units
                    </td>

                    {/* Barcode */}
                    <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground whitespace-nowrap">
                      {p.barcode}
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3">
                      <Badge
                        label={isLowStock ? "Low Stock" : "In Stock"}
                        color={isLowStock ? "red" : "green"}
                      />
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button className="p-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 transition-colors">
                          <Pencil size={13} className="text-blue-600 dark:text-blue-400" />
                        </button>
                        <button className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 transition-colors">
                          <Trash2 size={13} className="text-red-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="text-center text-sm text-muted-foreground py-16">
              No products match your search.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
