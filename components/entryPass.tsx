"use client";

import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

type EntryPassData = {
  token: string;
  expiresAt: string;
};

export default function EntryPass() {
  const [pass, setPass] = useState<EntryPassData | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!pass) return;

    const remaining = new Date(pass.expiresAt).getTime() - Date.now();

    if (remaining <= 0) {
      setPass(null);
      setMessage("QR Code sudah kedaluwarsa. Buat QR baru.");
      return;
    }

    const timeout = setTimeout(() => {
      setPass(null);
      setMessage("QR Code sudah kedaluwarsa. Buat QR baru.");
    }, remaining);

    return () => clearTimeout(timeout);
  }, [pass]);

  async function generateQR() {
    setLoading(true);
    setMessage("");
    setPass(null);

    try {
      const response = await fetch("/api/entry-pass", {
        method: "POST",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Gagal membuat QR Code.");
      }

      setPass(data);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-2xl bg-zinc-900 p-6 text-white">
      <div className="mb-5">
        <p className="text-sm font-semibold text-orange-500">
          FITZONE MEMBER
        </p>

        <h2 className="mt-1 text-2xl font-bold">
          Gym Entry Pass
        </h2>

        <p className="mt-2 text-sm text-zinc-400">
          Tampilkan QR Code ini kepada petugas untuk validasi
          akses masuk gym.
        </p>
      </div>

      {pass ? (
        <div className="flex flex-col items-center rounded-xl bg-white p-5 text-center text-black">
          <QRCodeSVG
            value={pass.token}
            size={220}
            level="H"
          />

          <p className="mt-4 font-bold">
            QR Code Aktif
          </p>

          <p className="mt-1 text-sm text-zinc-600">
            Berlaku sampai{" "}
            {new Date(pass.expiresAt).toLocaleTimeString("id-ID")}
          </p>

          <p className="mt-2 text-xs text-red-600">
            QR Code hanya bisa digunakan satu kali.
          </p>
        </div>
      ) : (
        <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-zinc-600 p-6 text-center">
          <div className="mb-3 text-5xl">▦</div>

          <p className="font-semibold">
            QR Code belum tersedia
          </p>

          <p className="mt-1 text-sm text-zinc-400">
            Tekan tombol di bawah untuk membuat QR Code.
          </p>
        </div>
      )}

      {message && (
        <p className="mt-4 text-sm text-orange-400">
          {message}
        </p>
      )}

      <button
        onClick={generateQR}
        disabled={loading}
        className="mt-5 w-full rounded-lg bg-orange-500 px-5 py-3 font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading
          ? "Membuat QR Code..."
          : pass
            ? "Buat QR Code Baru"
            : "Tampilkan QR Code"}
      </button>
    </section>
  );
}