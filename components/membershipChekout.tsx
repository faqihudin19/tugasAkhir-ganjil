
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Plan = {
  id: string;
  name: string;
  description: string;
  price: number;
  durationDays: number;
};

export default function MembershipCheckout({
  plans,
}: {
  plans: Plan[];
}) {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [planId, setPlanId] = useState(plans[0]?.id ?? "");
  const [payment, setPayment] = useState("Bank Transfer");
  const [error, setError] = useState("");

  const selectedPlan = plans.find(
    (plan) => plan.id === planId
  );

  function handleCheckout(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!selectedPlan) {
      setError("Silakan pilih membership terlebih dahulu.");
      return;
    }

    const transaction = {
      name,
      email,
      plan: selectedPlan.name,
      price: selectedPlan.price,
      durationDays: selectedPlan.durationDays,
      payment,
      status: "SIMULATED",
      date: new Date().toISOString(),
    };

    localStorage.setItem(
      "fitzoneTransaction",
      JSON.stringify(transaction)
    );

    router.push("/payment/finish");
  }

  return (
    <form onSubmit={handleCheckout} className="space-y-7">

      {/* PERSONAL INFORMATION */}
      <section className="bg-[#191919] border border-white/10 rounded-xl p-6">
        <h2 className="text-xl font-bold mb-6">
          Personal Information
        </h2>

        <div className="space-y-5">
          <div>
            <label className="block mb-2 text-sm">
              Nama Lengkap
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Masukkan nama lengkap"
              className="w-full bg-[#222] border border-white/10 rounded-lg p-4 outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm">
              Email Aktif
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="email@example.com"
              className="w-full bg-[#222] border border-white/10 rounded-lg p-4 outline-none focus:border-orange-500"
            />
          </div>
        </div>
      </section>

      {/* MEMBERSHIP SELECTION */}
      <section className="bg-[#191919] border border-white/10 rounded-xl p-6">
        <h2 className="text-xl font-bold mb-6">
          Choose Membership
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          {plans.map((plan) => (
            <button
              key={plan.id}
              type="button"
              onClick={() => setPlanId(plan.id)}
              className={`text-left p-5 rounded-xl border transition ${
                planId === plan.id
                  ? "border-orange-500 bg-orange-500/10"
                  : "border-white/10 bg-[#222] hover:border-orange-500"
              }`}
            >
              <p className="font-bold text-lg">
                {plan.name}
              </p>

              <p className="text-orange-500 font-black text-xl mt-3">
                Rp{plan.price.toLocaleString("id-ID")}
              </p>

              <p className="text-gray-400 text-sm mt-2">
                {plan.durationDays} hari
              </p>

              <p className="text-sm mt-4">
                {planId === plan.id ? "✓ Dipilih" : "Pilih paket"}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* PAYMENT METHOD */}
      <section className="bg-[#191919] border border-white/10 rounded-xl p-6">
        <h2 className="text-xl font-bold mb-6">
          Payment Method
        </h2>

        <select
          value={payment}
          onChange={(e) => setPayment(e.target.value)}
          className="w-full bg-[#222] border border-white/10 rounded-lg p-4 outline-none focus:border-orange-500"
        >
          <option value="Bank Transfer">
            Bank Transfer (Simulasi)
          </option>

          <option value="E-Wallet">
            E-Wallet (Simulasi)
          </option>

          <option value="Cash">
            Cash at Gym (Simulasi)
          </option>
        </select>

        <p className="text-gray-500 text-xs mt-3">
          Ini hanya simulasi pembayaran. Tidak ada uang
          yang ditransfer dan tidak ada transaksi Midtrans.
        </p>
      </section>

      {/* PURCHASE SUMMARY */}
      <section className="bg-[#191919] border border-white/10 rounded-xl p-6">
        <h2 className="text-xl font-bold mb-5">
          Purchase Summary
        </h2>

        <div className="flex justify-between text-gray-400 mb-4">
          <span>Membership</span>
          <span>{selectedPlan?.name}</span>
        </div>

        <div className="flex justify-between text-gray-400 mb-5">
          <span>Duration</span>
          <span>{selectedPlan?.durationDays} hari</span>
        </div>

        <div className="border-t border-white/10 pt-5 flex justify-between items-center">
          <span className="font-bold">Total Payment</span>

          <span className="text-orange-500 text-2xl font-black">
            Rp{(selectedPlan?.price ?? 0).toLocaleString("id-ID")}
          </span>
        </div>
      </section>

      {error && (
        <p className="text-red-400 text-sm">{error}</p>
      )}

      <button
        type="submit"
        className="w-full bg-orange-500 hover:bg-orange-600 py-4 rounded-lg font-bold transition"
      >
        COMPLETE PURCHASE
      </button>

    </form>
  );
}
