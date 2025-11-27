import React from "react";

export default function ProductCard({ product }) {
  return (
    <div className="border rounded p-3 hover:shadow transition">
      <img
        src={product?.image || "/placeholder.png"}
        alt={product.title}
        className="h-40 w-full object-cover rounded"
      />
      <h3 className="mt-2 font-semibold">{product.title}</h3>
      <p className="text-sm line-clamp-2">{product.short}</p>
      <div className="flex justify-between items-center mt-2">
        <span className="font-bold">
          {product.price ? `$${product.price}` : "Free"}
        </span>
        <a href={`/products/${product._id}`} className="text-sm underline">
          Details
        </a>
      </div>
    </div>
  );
}
