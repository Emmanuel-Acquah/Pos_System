import React, { useState, useRef, useEffect } from "react";
import { Search, ShoppingCart, CheckCircle, Printer, SlidersHorizontal, ChevronDown, X } from "lucide-react";
import { products } from "@/components/Shared/Mockdata";
import ProductCard from "@/components/Shared/ProductCard";
import CartItem from "@/components/Shared/CartItem";
import PaymentModal from "@/components/Shared/PaymentModal";
import { cn } from "@/lib/utils";

// Derive unique categories from products
const CATEGORIES = ["All", ...Array.from(new Set(products.map((p) => p.category))).sort()];

// ── Category filter dropdown ────────────────────────────────────────
function CategoryFilter({ active, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors",
          active !== "All"
            ? "border-blue-500 bg-blue-500/10 text-blue-600 dark:text-blue-400"
            : "border-border bg-card text-foreground hover:bg-muted"
        )}
      >
        <SlidersHorizontal size={14} />
        <span className="hidden sm:inline">{active === "All" ? "Filter" : active}</span>
        {active !== "All" && (
          <button
            onClick={(e) => { e.stopPropagation(); onChange("All"); }}
            className="ml-1 text-blue-400 hover:text-blue-600"
          >
            <X size={12} />
          </button>
        )}
        <ChevronDown size={13} className={cn("transition-transform duration-150", open && "rotate-180")} />
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-1.5 z-30 w-44 rounded-xl border border-border bg-background shadow-xl overflow-hidden">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => { onChange(cat); setOpen(false); }}
              className={cn(
                "flex w-full items-center justify-between px-3 py-2 text-sm transition-colors",
                active === cat
                  ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 font-semibold"
                  : "text-foreground hover:bg-muted"
              )}
            >
              {cat}
              {active === cat && <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ── POS Page ───────────────────────────────────────────────────────
const POSPage = () => {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [payModal, setPayModal] = useState(false);
  const [payMethod, setPayMethod] = useState("Cash");
  const [paid, setPaid] = useState(false);
  const [txnId] = useState(() => Math.floor(Math.random() * 900) + 100);

  // Derived values
  const filtered = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase()) ||
      p.barcode.includes(search);
    const matchesCategory = category === "All" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = subtotal * 0.025;
  const total = subtotal + tax;
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  // Cart actions
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeItem = (id) => setCart((prev) => prev.filter((i) => i.id !== id));

  const changeQty = (id, delta) =>
    setCart((prev) =>
      prev.map((i) => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)
    );

  const handleConfirmPayment = () => { setPayModal(false); setPaid(true); };
  const handleNewSale = () => { setCart([]); setPaid(false); setPayMethod("Cash"); };

  // ── Success screen ─────────────────────────────────────────────
  if (paid) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-5 py-20">
        <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center">
          <CheckCircle size={40} className="text-green-500" />
        </div>
        <div className="text-2xl font-bold text-foreground">Payment Successful!</div>
        <div className="text-sm text-muted-foreground">
          Transaction TXN-{txnId} completed via {payMethod}
        </div>
        <div className="text-4xl font-bold text-green-500 font-mono">GH₵ {total.toFixed(2)}</div>
        <div className="flex gap-3 mt-2">
          <button className="flex items-center gap-2 border border-border bg-card text-foreground text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-muted transition-colors">
            <Printer size={15} /> Print Receipt
          </button>
          <button
            onClick={handleNewSale}
            className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-colors"
          >
            New Sale
          </button>
        </div>
      </div>
    );
  }

  // ── Main POS layout ────────────────────────────────────────────
  return (
    <div className="flex flex-col lg:flex-row gap-0 -m-6 lg:h-[calc(100vh-64px)] overflow-hidden">

      {/* ── Products Panel ── */}
      <div className="flex-1 flex flex-col gap-4 p-5 overflow-hidden">

        {/* Search + Filter */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search product, category or scan barcode…"
              className="w-full bg-card border border-border rounded-xl py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <CategoryFilter active={category} onChange={setCategory} />
        </div>

        {/* Active category chip */}
        {category !== "All" && (
          <div className="flex items-center gap-2 -mt-1">
            <span className="text-xs text-muted-foreground">Showing:</span>
            <span className="inline-flex items-center gap-1 bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-semibold px-2.5 py-1 rounded-full">
              {category}
              <button onClick={() => setCategory("All")}>
                <X size={11} />
              </button>
            </span>
            <span className="text-xs text-muted-foreground">{filtered.length} product{filtered.length !== 1 ? "s" : ""}</span>
          </div>
        )}

        {/* Product grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3 overflow-y-auto pb-2">
          {filtered.length === 0 ? (
            <div className="col-span-full text-center text-sm text-muted-foreground py-16">
              No products match your search.
            </div>
          ) : (
            filtered.map((p) => (
              <ProductCard key={p.id} product={p} onAdd={addToCart} />
            ))
          )}
        </div>
      </div>

      {/* ── Cart Panel ── */}
      <div className="w-full lg:w-72 xl:w-80 bg-card border-t lg:border-t-0 lg:border-l border-border flex flex-col shrink-0 max-h-[60vh] lg:max-h-full">

        {/* Cart header */}
        <div className="flex items-center gap-2 px-5 py-4 border-b border-border">
          <ShoppingCart size={16} className="text-blue-500" />
          <span className="font-bold text-sm text-foreground">Cart</span>
          <span className="ml-auto bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-bold px-2.5 py-0.5 rounded-full">
            {cartCount} {cartCount === 1 ? "item" : "items"}
          </span>
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto px-4 py-2">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-3 py-8">
              <ShoppingCart size={40} className="opacity-20" />
              <span className="text-sm">Cart is empty</span>
            </div>
          ) : (
            cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onRemove={removeItem}
                onQtyChange={changeQty}
              />
            ))
          )}
        </div>

        {/* Totals + checkout */}
        <div className="px-5 py-4 border-t border-border space-y-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Subtotal</span>
            <span className="font-mono">GH₵{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Tax (2.5%)</span>
            <span className="font-mono">GH₵{tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-border">
            <span className="text-sm font-bold text-foreground">TOTAL</span>
            <span className="text-lg font-bold text-blue-600 dark:text-blue-400 font-mono">
              GH₵{total.toFixed(2)}
            </span>
          </div>
          <button
            onClick={() => cart.length > 0 && setPayModal(true)}
            disabled={cart.length === 0}
            className="w-full mt-2 py-3 rounded-xl text-sm font-bold transition-all duration-200 bg-green-500 text-white hover:bg-green-600 disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed"
          >
            Proceed to Payment
          </button>
        </div>
      </div>

      {/* ── Payment Modal ── */}
      {payModal && (
        <PaymentModal
          total={total}
          payMethod={payMethod}
          onMethodChange={setPayMethod}
          onConfirm={handleConfirmPayment}
          onCancel={() => setPayModal(false)}
        />
      )}
    </div>
  );
};

export default POSPage;
