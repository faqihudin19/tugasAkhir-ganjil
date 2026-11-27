
import Link from "next/link";
import RegisterForm from "@/components/registerForm";

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-[#111] text-white flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">

        <Link
          href="/"
          className="block text-center text-3xl font-black text-orange-500 mb-10"
        >
          FITZONE.
        </Link>

        <section className="bg-[#191919] border border-white/10 rounded-2xl p-8">
          <div className="text-center mb-8">
            <p className="text-orange-500 font-bold tracking-widest">
              JOIN FITZONE
            </p>

            <h1 className="text-3xl font-black mt-3">
              CREATE ACCOUNT
            </h1>

            <p className="text-gray-400 mt-3 text-sm">
              Buat akun untuk menjadi member FITZONE.
            </p>
          </div>

          <RegisterForm />

          <p className="text-center text-gray-500 text-xs mt-8">
            © {new Date().getFullYear()} FITZONE. All Rights Reserved.
          </p>
        </section>
      </div>
    </main>
  );
}
