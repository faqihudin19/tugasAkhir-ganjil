
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";

type User = {
  name: string;
  email: string;
};

type Booking = {
  id: string;
  trainer: string;
  date: string;
  time: string;
  status: string;
};

export default function DashboardPage() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [qrCode, setQrCode] = useState("");

  const [trainer, setTrainer] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    const savedUser = localStorage.getItem("fitzoneCurrentUser");

    if (!savedUser) {
      router.replace("/login");
      return;
    }

    try {
      const currentUser: User = JSON.parse(savedUser);
      setUser(currentUser);

      const savedBookings = localStorage.getItem(
        `fitzoneBookings_${currentUser.email}`
      );

      if (savedBookings) {
        setBookings(JSON.parse(savedBookings));
      }

      let token = localStorage.getItem(
        `fitzoneQR_${currentUser.email}`
      );

      if (!token) {
        token = crypto.randomUUID();

        localStorage.setItem(
          `fitzoneQR_${currentUser.email}`,
          token
        );
      }

      setQrCode(`FITZONE|${currentUser.email}|${token}`);
    } catch {
      localStorage.removeItem("fitzoneCurrentUser");
      router.replace("/login");
    }
  }, [router]);

  function handleLogout() {
    localStorage.removeItem("fitzoneCurrentUser");
    router.replace("/login");
  }

  function handleBooking(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!user) return;

    const newBooking: Booking = {
      id: crypto.randomUUID(),
      trainer,
      date,
      time,
      status: "PENDING",
    };

    const updatedBookings = [...bookings, newBooking];

    setBookings(updatedBookings);

    localStorage.setItem(
      `fitzoneBookings_${user.email}`,
      JSON.stringify(updatedBookings)
    );

    setTrainer("");
    setDate("");
    setTime("");

    alert("Booking berhasil dibuat!");
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-[#111] text-white flex items-center justify-center">
        Memuat dashboard...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#111] text-white">

      {/* HEADER */}
      <header className="bg-[#191919] border-b border-white/10 px-6 py-5">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-black text-orange-500">
            FITZONE.
          </h1>

          <button
            onClick={handleLogout}
            className="bg-orange-500 hover:bg-orange-600 px-5 py-2 rounded-lg font-bold"
          >
            LOGOUT
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* WELCOME */}
        <p className="text-orange-500 font-bold">
          MEMBER DASHBOARD
        </p>

        <h2 className="text-3xl md:text-4xl font-black mt-3">
          Welcome, {user.name}!
        </h2>

        <p className="text-gray-400 mt-2">
          Selamat datang di dashboard member FITZONE.
        </p>

        {/* MEMBER INFORMATION */}
        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <div className="bg-[#191919] p-6 rounded-xl border border-white/10">
            <p className="text-gray-400">Nama Member</p>
            <h3 className="text-xl font-bold mt-3">
              {user.name}
            </h3>
          </div>

          <div className="bg-[#191919] p-6 rounded-xl border border-white/10">
            <p className="text-gray-400">Email</p>
            <h3 className="text-lg font-bold mt-3 break-all">
              {user.email}
            </h3>
          </div>

          <div className="bg-[#191919] p-6 rounded-xl border border-white/10">
            <p className="text-gray-400">Total Booking</p>
            <h3 className="text-3xl font-black text-orange-500 mt-3">
              {bookings.length}
            </h3>
          </div>

        </div>

        {/* QR CODE */}
        <section className="bg-[#191919] border border-white/10 rounded-xl p-8 mt-10 text-center">
          <p className="text-orange-500 font-bold tracking-widest">
            MEMBER ENTRY PASS
          </p>

          <h3 className="text-2xl font-black mt-3">
            QR CODE ACCESS
          </h3>

          <p className="text-gray-400 mt-2">
            Tunjukkan QR Code ini sebagai kartu identitas member FITZONE.
          </p>

          <div className="bg-white p-5 rounded-xl inline-block mt-8">
            {qrCode && (
              <QRCodeSVG
                value={qrCode}
                size={200}
                level="H"
              />
            )}
          </div>

          <p className="text-gray-400 text-sm mt-5">
            Member: {user.name}
          </p>

          <p className="text-orange-500 font-bold mt-2">
            FITZONE MEMBER
          </p>
        </section>

        {/* BOOKING AND HISTORY */}
        <div className="grid lg:grid-cols-2 gap-8 mt-12">

          {/* BOOKING FORM */}
          <section className="bg-[#191919] p-6 rounded-xl border border-white/10">
            <h3 className="text-2xl font-bold mb-6">
              Book Personal Trainer
            </h3>

            <form onSubmit={handleBooking} className="space-y-5">

              <div>
                <label className="block mb-2 text-sm">
                  Pilih Trainer
                </label>

                <select
                  value={trainer}
                  onChange={(e) => setTrainer(e.target.value)}
                  required
                  className="w-full bg-[#222] p-4 rounded-lg border border-white/10 outline-none focus:border-orange-500"
                >
                  <option value="">Pilih Trainer</option>
                  <option value="John">John</option>
                  <option value="Michael">Michael</option>
                  <option value="David">David</option>
                </select>
              </div>

              <div>
                <label className="block mb-2 text-sm">
                  Tanggal
                </label>

                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="w-full bg-[#222] p-4 rounded-lg border border-white/10 outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm">
                  Jam
                </label>

                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                  className="w-full bg-[#222] p-4 rounded-lg border border-white/10 outline-none focus:border-orange-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 p-4 rounded-lg font-bold"
              >
                BOOK NOW
              </button>

            </form>
          </section>

          {/* BOOKING HISTORY */}
          <section className="bg-[#191919] p-6 rounded-xl border border-white/10">
            <h3 className="text-2xl font-bold mb-6">
              Booking History
            </h3>

            {bookings.length === 0 ? (
              <p className="text-gray-400">
                Kamu belum memiliki booking.
              </p>
            ) : (
              <div className="space-y-4">
                {bookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="border border-white/10 p-4 rounded-lg"
                  >
                    <h4 className="font-bold text-lg">
                      {booking.trainer}
                    </h4>

                    <p className="text-gray-400 text-sm mt-2">
                      Tanggal: {booking.date}
                    </p>

                    <p className="text-gray-400 text-sm">
                      Jam: {booking.time}
                    </p>

                    <span className="inline-block mt-3 px-3 py-1 rounded-full text-xs font-bold bg-orange-500/20 text-orange-400">
                      {booking.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

        </div>
      </div>
    </main>
  );
}
