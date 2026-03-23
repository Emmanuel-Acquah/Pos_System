import React from "react";
import { X } from "lucide-react";

const METHODS = [
  { key: "Cash", emoji: "💵" },
  { key: "Mobile Money", emoji: "📱" },
  { key: "Card", emoji: "💳" },
];

const PaymentModal = ({ total, payMethod, onMethodChange, onConfirm, onCancel }) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
    <div className="bg-card border border-border rounded-2xl p-8 w-full max-w-sm shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <h2 className="text-lg font-bold text-foreground">Payment</h2>
        <button onClick={onCancel} className="text-muted-foreground hover:text-foreground transition-colors">
          <X size={18} />
        </button>
      </div>

      {/* Total */}
      <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 font-mono mb-6">
        GH₵ {total.toFixed(2)}
      </div>

      {/* Method selector */}
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
        Select Payment Method
      </p>
      <div className="flex gap-2 mb-7">
        {METHODS.map(({ key, emoji }) => (
          <button
            key={key}
            onClick={() => onMethodChange(key)}
            className={`flex-1 py-3 px-1 rounded-xl border-2 text-xs font-bold transition-all duration-150 ${
              payMethod === key
                ? "border-blue-500 bg-blue-500/10 text-blue-600 dark:text-blue-400"
                : "border-border text-muted-foreground hover:border-muted-foreground"
            }`}
          >
            <span className="block text-lg mb-0.5">{emoji}</span>
            {key}
          </button>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={onCancel}
          className="flex-1 py-3 rounded-xl border border-border text-sm font-semibold text-muted-foreground hover:bg-muted transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          className="flex-1 py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white text-sm font-bold transition-colors"
        >
          Confirm Payment
        </button>
      </div>
    </div>
  </div>
);

export default PaymentModal;
