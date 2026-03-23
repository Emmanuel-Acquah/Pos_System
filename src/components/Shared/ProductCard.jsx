import React from "react";
import { Package } from "lucide-react";

const ProductCard = ({ product, onAdd }) => {
  const isLowStock = product.stock <= product.minStock;

  return (
    <button
      onClick={() => onAdd(product)}
      className="relative bg-card border border-border rounded-2xl p-4 text-left transition-all duration-150 hover:border-blue-500/50 hover:shadow-sm active:scale-95 cursor-pointer"
    >
      {/* Low stock dot */}
      {isLowStock && (
        <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-red-500" title="Low Stock" />
      )}

      {/* Icon */}
      <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center mb-3">
        <Package size={18} className="text-blue-500" />
      </div>

      {/* Name */}
      <div className="text-xs font-semibold text-foreground leading-snug mb-1 line-clamp-2">
        {product.name}
      </div>

      {/* Category */}
      <div className="text-[10px] text-muted-foreground mb-2">{product.category}</div>

      {/* Price */}
      <div className="text-sm font-bold text-blue-600 dark:text-blue-400 font-mono">
        GH₵{product.price.toFixed(2)}
      </div>

      {/* Stock */}
      <div className={`text-[10px] mt-1 ${isLowStock ? "text-red-500" : "text-muted-foreground"}`}>
        {isLowStock ? `Low stock: ${product.stock}` : `In stock: ${product.stock}`}
      </div>
    </button>
  );
};

export default ProductCard;
