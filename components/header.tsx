
import Link from "next/link";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <Link href="/" className="text-2xl font-black text-orange-500">
          FITZONE<span className="text-white">.</span>
        </Link>

        <nav className="hidden md:flex gap-7 text-sm text-gray-300">
          <a href="/#home" className="hover:text-orange-500">Home</a>
          <a href="/#about" className="hover:text-orange-500">About</a>
          <a href="/#classes" className="hover:text-orange-500">Classes</a>
          <a href="/#membership" className="hover:text-orange-500">Membership</a>
          <a href="/#trainers" className="hover:text-orange-500">Trainers</a>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-white text-sm hover:text-orange-500"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="bg-orange-500 hover:bg-orange-600 px-5 py-3 rounded-lg text-white text-sm font-bold"
          >
            JOIN NOW
          </Link>
        </div>
      </div>
    </header>
  );
}

