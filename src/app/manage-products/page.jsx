"use client";
import axios from "axios";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function ManageProduct() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/register");
  }, [status]);

  useEffect(() => {
    axios
      .get(`${process.env.NEXT_PUBLIC_API_BASE}/products`)
      .then((r) => setProducts(r.data))
      .catch(console.error);
  }, []);

  const del = async (id) => {
    if (!confirm("Delete?")) return;
    try {
      await axios.delete(`${process.env.NEXT_PUBLIC_API_BASE}/products/${id}`);
      setProducts((p) => p.filter((x) => x._id !== id));
      toast.success("Deleted");
    } catch {
      toast.error("Delete failed");
    }
  };

  if (status === "loading") return <div className="p-6">Loading...</div>;
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-xl">Manage Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        {products.map((p) => (
          <div key={p._id} className="border p-3 rounded">
            <h3 className="font-semibold">{p.title}</h3>
            <p className="text-sm line-clamp-2">{p.short}</p>
            <div className="flex gap-2 mt-3">
              <a href={`/items/${p._id}`} className="btn btn-sm">
                View
              </a>
              <button
                onClick={() => del(p._id)}
                className="btn btn-sm btn-error"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
