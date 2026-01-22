"use client";


import { useState } from "react";
import { loginUser, registerUser } from "@/lib/auth";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div>
      Home
    </div>
  )
}
