import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto p-6 space-y-12">
      {/* Hero */}
      <section className="min-h-[50vh] flex flex-col justify-center">
        <h1 className="text-4xl font-bold">Manage Products Easily</h1>
        <p className="mt-3 text-lg">
          Simple demo with NextAuth and protected pages.
        </p>
        <div className="mt-6 flex gap-4">
          <Link href="/products" className="btn">
            Browse Products
          </Link>
          <Link href="/add-product" className="btn btn-ghost">
            Add Product
          </Link>
        </div>
      </section>

      {/* Features */}
      <section>
        <h2 className="text-2xl font-semibold">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div className="p-4 border rounded">Auth with Google</div>
          <div className="p-4 border rounded">Protected pages</div>
          <div className="p-4 border rounded">Responsive UI</div>
        </div>
      </section>

      {/* Items preview */}
      <section>
        <h2 className="text-2xl font-semibold">Popular Items</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div className="border p-3 rounded">Item A</div>
          <div className="border p-3 rounded">Item B</div>
          <div className="border p-3 rounded">Item C</div>
        </div>
      </section>

      {/* Testimonials */}
      <section>
        <h2 className="text-2xl font-semibold">Testimonials</h2>
        <p className="mt-2 text-sm text-gray-600">
          “Great small app for demos.”
        </p>
      </section>

      {/* CTA banner */}
      <section className="p-6 bg-gradient-to-r from-sky-400 to-teal-400 rounded text-white">
        <h3 className="text-xl font-bold">Ready to get started?</h3>
        <p>Use Google to login and start adding products.</p>
      </section>

      {/* Footer placeholder */}
    </div>
  );
}
