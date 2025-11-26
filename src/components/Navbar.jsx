import { signIn, signOut, useSession } from "next-auth/react";
import Link from "next/link";
import React, { useState } from "react";

export default function Navbar() {
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl">
          MyProducts
        </Link>

        <div className="hidden md:flex gap-6">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/products">Products</Link>
        </div>

        <div>
          {!session ? (
            <div className="flex gap-2">
              <button onClick={() => signIn()} className="btn btn-sm">
                Login
              </button>
              <Link href="/auth/register" className="btn btn-ghost btn-sm">
                Register
              </Link>
            </div>
          ) : (
            <div className="relative">
              <button onClick={() => setOpen(!open)} className="btn btn-sm">
                {session.user.name?.split(" ")[0] || "Me"}
              </button>
              {open && (
                <div className="absolute right-0 mt-2 bg-white shadow rounded p-2 w-48">
                  <div className="text-sm py-1">{session.user.email}</div>
                  <Link href="/add-product" className="block py-1">
                    Add Product
                  </Link>
                  <Link href="/manage-products" className="block py-1">
                    Manage Products
                  </Link>
                  <button
                    onClick={() => signOut()}
                    className="w-full text-left py-1"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
