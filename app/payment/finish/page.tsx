
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Transaction = {
  name: string;
  email: string;
  plan: string;
  price: number;
  durationDays: number;
  payment: string;
  status: string;
};

export default function PaymentFinishPage() {
  const [transaction, setTransaction] =
    useState<Transaction | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("fitzoneTransaction");

    if (saved) {
      setTransaction(JSON.parse(saved));
    }
  }, []);

  if (!transaction) {
    return (
      <main className="min-h-screen bg-[#111] text-white flex items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold">
            Transaksi tidak ditemukan
          </h1>

          <Link
            href="/membership"
            className="inline-block mt-6 text-orange-500"
          >
            Kembali ke Membership
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#111] text-white flex items-center justify-center px-6 py-12">
      <section className="max-w-xl w-full bg-[#191919] border border-white/10 rounded-2xl p-8 text-center">

        <div className="w-20 h-20 rounded-full bg-orange-500/10 text-orange-500 flex items-center justify-center text-4xl mx-auto">
          ✓
        </div>

        <h1 className="text-3xl font-black mt-6">
          PURCHASE COMPLETED
        </h1>

        <p className="text-gray-400 mt-3">
          Simulasi pembelian membership FITZONE berhasil.
        </p>

        <div className="text-left bg-[#222] rounded-xl p-5 mt-8 space-y-4">
          <div className="flex justify-between gap-4">
            <span className="text-gray-400">Nama</span>
            <span>{transaction.name}</span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-gray-400">Email</span>
            <span className="break-all">{transaction.email}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-400">Membership</span>
            <span>{transaction.plan}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-400">Durasi</span>
            <span>{transaction.durationDays} hari</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-400">Metode pembayaran</span>
            <span>{transaction.payment}</span>
          </div>

          <div className="border-t border-white/10 pt-4 flex justify-between">
            <span className="font-bold">Total</span>
            <span className="font-black text-orange-500">
              Rp{transaction.price.toLocaleString("id-ID")}
            </span>
          </div>
        </div>

        <p className="text-yellow-400 text-xs mt-6">
          Status: SIMULASI — pembayaran asli tidak dilakukan.
        </p>

        <Link
          href="/"
          className="block bg-orange-500 hover:bg-orange-600 rounded-lg py-4 font-bold mt-8 transition"
        >
          BACK TO HOME
        </Link>

      </section>
    </main>
  );
}
