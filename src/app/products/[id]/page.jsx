import axios from "axios";
import React from "react";

async function getProduct(id) {
  const res = await axios.get(
    `${process.env.NEXT_PUBLIC_API_BASE}/products/${id}`
  );
  return res.data;
}

export default async function ProductDetail({ params }) {
  const product = await getProduct(params.id).catch(() => null);
  if (!product) return <div className="p-6">Product not found</div>;
  return (
    <div className="max-w-4xl mx-auto p-6">
      <img
        src={product.image || "/placeholder.png"}
        className="w-full h-64 object-cover rounded"
      />
      <h1 className="mt-4 text-2xl font-bold">{product.title}</h1>
      <p className="mt-2">{product.description}</p>
      <div className="mt-3">
        Price: <strong>{product.price ? `$${product.price}` : "Free"}</strong>
      </div>
      <div className="mt-4">
        <a href="/items" className="btn btn-ghost">
          Back
        </a>
      </div>
    </div>
  );
}
