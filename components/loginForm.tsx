
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type DemoUser = {
  name: string;
  email: string;
  password: string;
};

export default function LoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const users: DemoUser[] = JSON.parse(
      localStorage.getItem("fitzoneUsers") || "[]"
    );

    const user = users.find(
      (item) =>
        item.email.toLowerCase() === email.trim().toLowerCase() &&
        item.password === password
    );

    if (!user) {
      setError("Email atau password salah. Periksa kembali akunmu.");
      return;
    }

    const currentUser = {
      name: user.name,
      email: user.email,
    };

    localStorage.setItem(
      "fitzoneCurrentUser",
      JSON.stringify(currentUser)
    );

    router.push("/dashboard");
  }

  return (
    <form onSubmit={handleLogin} className="space-y-5">
      <div>
        <label className="block mb-2 text-sm">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="email@example.com"
          className="w-full bg-[#222] p-4 rounded-lg outline-none border border-white/10 focus:border-orange-500"
        />
      </div>

      <div>
        <label className="block mb-2 text-sm">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          placeholder="Masukkan password"
          className="w-full bg-[#222] p-4 rounded-lg outline-none border border-white/10 focus:border-orange-500"
        />
      </div>

      {error && (
        <p className="text-red-400 text-sm">{error}</p>
      )}

      <button
        type="submit"
        className="w-full bg-orange-500 hover:bg-orange-600 p-4 rounded-lg font-bold transition"
      >
        LOGIN
      </button>

      <p className="text-center text-gray-400 text-sm">
        Belum punya akun?{" "}
        <Link href="/register" className="text-orange-500 hover:text-orange-400">
          Register
        </Link>
      </p>
    </form>
  );
}
