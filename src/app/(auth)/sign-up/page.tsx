"use client";

import { useState } from "react";
import { loginUser, registerUser } from "@/lib/auth";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="p-6 space-y-3 max-w-sm">
      <input
        className="border p-2 w-full"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        className="border p-2 w-full"
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
  
      <button
        className="bg-black text-white p-2 w-full"
        onClick={() => registerUser(email, password)}
      >
        Register
      </button>

     
    </div>
  );
}
