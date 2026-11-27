
export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">

        <div>
          <h2 className="text-3xl font-black text-orange-500">
            FITZONE.
          </h2>
          <p className="mt-4 text-sm leading-7">
            Transform your body, transform your life.
            Mulai perjalanan fitness bersama FITZONE.
          </p>
        </div>

        <div>
          <h3 className="text-white font-bold mb-4">Quick Links</h3>
          <div className="flex flex-col gap-3 text-sm">
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#classes">Classes</a>
            <a href="#membership">Membership</a>
            <a href="#trainers">Trainers</a>
          </div>
        </div>

        <div>
          <h3 className="text-white font-bold mb-4">Contact Us</h3>
          <p className="text-sm leading-7">
            Malang, Jawa Timur<br />
            Email: info@fitzone.com<br />
            Phone: 0812-3456-7890
          </p>
        </div>

      </div>

      <div className="border-t border-white/10 py-6 text-center text-sm">
        © 2026 FITZONE Gym. All Rights Reserved.
      </div>
    </footer>
  );
}
