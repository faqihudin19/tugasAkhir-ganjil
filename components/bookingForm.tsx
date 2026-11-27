
"use client";

import { useState } from "react";

export default function BookingForm() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleBooking(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const form = new FormData(e.currentTarget);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          trainer: form.get("trainer"),
          date: form.get("date"),
          time: form.get("time"),
          notes: form.get("notes"),
        }),
      });

      const result = await response.json();

      setMessage(result.message);

      if (response.ok) {
        e.currentTarget.reset();
      }
    } catch {
      setMessage("Gagal mengirim booking.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleBooking} className="space-y-5">
      <div>
        <label className="block mb-2">Pilih Trainer</label>
        <select
          name="trainer"
          required
          className="w-full bg-[#222] p-4 rounded-lg border border-white/10"
        >
          <option value="">Pilih trainer</option>
          <option>Alex Johnson</option>
          <option>Sarah Williams</option>
          <option>Michael Brown</option>
        </select>
      </div>

      <div>
        <label className="block mb-2">Tanggal</label>
        <input
          name="date"
          type="date"
          min={new Date().toLocaleDateString("en-CA")}
          required
          className="w-full bg-[#222] p-4 rounded-lg border border-white/10"
        />
      </div>

      <div>
        <label className="block mb-2">Jam</label>
        <select
          name="time"
          required
          className="w-full bg-[#222] p-4 rounded-lg border border-white/10"
        >
          <option value="">Pilih jam</option>
          <option value="08:00">08:00</option>
          <option value="10:00">10:00</option>
          <option value="13:00">13:00</option>
          <option value="15:00">15:00</option>
          <option value="17:00">17:00</option>
        </select>
      </div>

      <div>
        <label className="block mb-2">Catatan</label>
        <textarea
          name="notes"
          maxLength={500}
          rows={3}
          className="w-full bg-[#222] p-4 rounded-lg border border-white/10"
          placeholder="Tambahkan catatan (opsional)"
        />
      </div>

      {message && (
        <p className="text-orange-400 text-sm">{message}</p>
      )}

      <button
        disabled={loading}
        className="w-full bg-orange-500 hover:bg-orange-600 p-4 rounded-lg font-bold disabled:opacity-50"
      >
        {loading ? "Mengirim..." : "BOOK TRAINER"}
      </button>
    </form>
  );
}
