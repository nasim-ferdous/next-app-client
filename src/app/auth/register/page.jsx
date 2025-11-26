"use client";
import { signIn } from "next-auth/react";
import React from "react";

export default function Register() {
  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-2xl font-semibold">Login</h2>
      <button onClick={() => signIn("google")} className="btn btn-primary mt-4">
        Sign in with Google
      </button>

      {/* credentials form (UI-only) */}
      <div className="mt-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Credentials login not implemented (Google used)");
          }}
        >
          <input
            placeholder="Email"
            className="input input-bordered w-full mb-2"
          />
          <input
            placeholder="Password"
            type="password"
            className="input input-bordered w-full mb-2"
          />
          <button className="btn btn-ghost w-full">register</button>
        </form>
      </div>
    </div>
  );
}
