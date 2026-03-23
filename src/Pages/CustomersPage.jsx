import React, { useState } from "react";
import { Plus, Phone, Mail, MapPin, Search } from "lucide-react";
import { customers } from "@/components/Shared/Mockdata";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import AddCustomerForm from "@/components/Shared/CostumerForm/AddCustomerForm";

const CustomersPage = () => {
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const filtered = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search) ||
    c.email.toLowerCase().includes(search.toLowerCase())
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
            placeholder="Search by name, phone or email…"
            className="w-full bg-card border border-border rounded-xl py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-blue-500 transition-colors"
          />
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-colors"
        >
          <Plus size={15} /> Add Customer
        </button>
      </div>

      <AddCustomerForm
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={customer => console.log("New customer:", customer)}
      />

      {/* ── Customer Cards Grid ── */}
      {filtered.length === 0 ? (
        <div className="text-center text-sm text-muted-foreground py-20">
          No customers match your search.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((c) => (
            <div
              key={c.id}
              className="bg-card border border-border rounded-2xl p-5 flex flex-col gap-4 hover:border-blue-500/40 transition-colors"
            >
              {/* Avatar + name */}
              <div className="flex items-center gap-3">
                <Avatar size="lg" className="bg-blue-500/15">
                  <AvatarFallback className="bg-blue-500/15 text-blue-600 dark:text-blue-400 font-bold text-base">
                    {c.name.split(" ").map((n) => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="text-sm font-bold text-foreground">{c.name}</div>
                  <div className="text-[11px] text-muted-foreground font-mono">{c.id}</div>
                </div>
              </div>

              {/* Contact info */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Phone size={11} className="shrink-0" />
                  {c.phone}
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Mail size={11} className="shrink-0" />
                  <span className="truncate">{c.email}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <MapPin size={11} className="shrink-0" />
                  {c.address}
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-muted/50 rounded-xl p-2.5 text-center">
                  <div className="text-sm font-bold text-yellow-500">⭐ {c.loyaltyPoints}</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">Points</div>
                </div>
                <div className="bg-muted/50 rounded-xl p-2.5 text-center">
                  <div className="text-sm font-bold text-blue-600 dark:text-blue-400">{c.totalVisits}</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">Visits</div>
                </div>
                <div className="bg-muted/50 rounded-xl p-2.5 text-center">
                  <div className="text-sm font-bold text-green-600 dark:text-green-400 font-mono">
                    {c.totalSpent >= 1000
                      ? `${(c.totalSpent / 1000).toFixed(1)}k`
                      : c.totalSpent.toFixed(0)}
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">Spent</div>
                </div>
              </div>

              {/* Last visit */}
              <div className="text-[10px] text-muted-foreground border-t border-border pt-3">
                Last visit: <span className="font-medium text-foreground">{c.lastVisit}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomersPage;
