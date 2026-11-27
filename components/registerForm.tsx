
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type DemoUser = {
  name: string;
  email: string;
  password: string;
};

export default function RegisterForm() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("Password minimal 6 karakter.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Konfirmasi password tidak cocok.");
      return;
    }

    const users: DemoUser[] = JSON.parse(
      localStorage.getItem("fitzoneUsers") || "[]"
    );

    const existingUser = users.find(
      (user) => user.email.toLowerCase() === email.toLowerCase()
    );

    if (existingUser) {
      setError("Email sudah terdaftar. Silakan login.");
      return;
    }

    const newUser: DemoUser = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    };

    users.push(newUser);

    localStorage.setItem("fitzoneUsers", JSON.stringify(users));

    alert("Registrasi berhasil! Silakan login.");

    router.push("/login");
  }

  return (
    <form onSubmit={handleRegister} className="space-y-5">
      <div>
        <label className="block mb-2 text-sm">Nama Lengkap</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="Masukkan nama lengkap"
          className="w-full bg-[#222] p-4 rounded-lg outline-none border border-white/10 focus:border-orange-500"
        />
      </div>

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
          minLength={6}
          placeholder="Minimal 6 karakter"
          className="w-full bg-[#222] p-4 rounded-lg outline-none border border-white/10 focus:border-orange-500"
        />
      </div>

      <div>
        <label className="block mb-2 text-sm">
          Konfirmasi Password
        </label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          placeholder="Ulangi password"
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
        CREATE ACCOUNT
      </button>

      <p className="text-center text-gray-400 text-sm">
        Sudah punya akun?{" "}
        <Link href="/login" className="text-orange-500 hover:text-orange-400">
          Login
        </Link>
      </p>
    </form>
  );
}
