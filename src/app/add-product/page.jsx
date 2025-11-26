"use client";
import axios from "axios";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function AddProduct() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/register");
  }, [status]);

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = {
      title: form.title.value,
      short: form.short.value,
      description: form.description.value,
      price: form.price.value ? Number(form.price.value) : 0,
      image: form.image.value || "",
    };
    setSubmitting(true);
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_BASE}/products`,{ cache: "no-store" }, data);
      toast.success("Product added");
      router.push("/manage-products");
    } catch {
      toast.error("Failed to add");
    } finally {
      setSubmitting(false);
    }
  };
  if (status === "loading") return <div className="p-6">Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-xl font-semibold">Add Product</h2>
      <form onSubmit={onSubmit} className="space-y-3 mt-4">
        <input
          name="title"
          required
          placeholder="Title"
          className="input input-bordered w-full"
        />
        <input
          name="short"
          placeholder="Short description"
          className="input input-bordered w-full"
        />
        <textarea
          name="description"
          placeholder="Full description"
          className="textarea textarea-bordered w-full"
        />
        <input
          name="price"
          type="number"
          placeholder="Price"
          className="input input-bordered w-full"
        />
        <input
          name="image"
          placeholder="Image URL (optional)"
          className="input input-bordered w-full"
        />
        <button type="submit" className="btn" disabled={submitting}>
          {submitting ? "Adding..." : "Submit"}
        </button>
      </form>
    </div>
  );
}
