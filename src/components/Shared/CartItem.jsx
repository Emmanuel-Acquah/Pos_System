import React from "react";
import { Trash2 } from "lucide-react";

const CartItem = ({ item, onRemove, onQtyChange }) => (
  <div className="py-3 border-b border-border/60 last:border-0">
    {/* Name + remove */}
    <div className="flex items-start justify-between gap-2 mb-2">
      <span className="text-xs font-semibold text-foreground leading-snug flex-1">
        {item.name}
      </span>
      <button
        onClick={() => onRemove(item.id)}
        className="text-red-500 hover:text-red-600 transition-colors flex-shrink-0"
      >
        <Trash2 size={13} />
      </button>
    </div>

    {/* Qty controls + subtotal */}
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <button
          onClick={() => onQtyChange(item.id, -1)}
          className="w-6 h-6 rounded-md bg-muted border border-border text-foreground text-sm font-bold flex items-center justify-center hover:bg-muted/80 transition-colors"
        >
          −
        </button>
        <span className="text-xs font-bold text-foreground w-5 text-center">
          {item.qty}
        </span>
        <button
          onClick={() => onQtyChange(item.id, 1)}
          className="w-6 h-6 rounded-md bg-muted border border-border text-foreground text-sm font-bold flex items-center justify-center hover:bg-muted/80 transition-colors"
        >
          +
        </button>
      </div>
      <span className="text-xs font-bold text-blue-600 dark:text-blue-400 font-mono">
        GH₵{(item.price * item.qty).toFixed(2)}
      </span>
    </div>
  </div>
);

export default CartItem;
