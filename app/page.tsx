
import Header from "@/components/header";
import Footer from "@/components/footer";
import { classes, memberships, trainers } from "@/data/gym";

export default function Home() {
  return (
    <main className="bg-[#111111] text-white min-h-screen">

      <Header />

      {/* HERO SECTION */}
      <section
        id="home"
        className="min-h-screen flex items-center bg-cover bg-center relative"
        style={{
          backgroundImage:
            "linear-gradient(to right, #000 10%, rgba(0,0,0,0.75), rgba(0,0,0,0.2)), url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1800')",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 pt-24 w-full">
          <div className="max-w-2xl">
            <p className="text-orange-500 font-bold tracking-[4px] mb-5">
              WELCOME TO FITZONE
            </p>

            <h1 className="text-5xl md:text-7xl font-black leading-tight">
              BUILD YOUR BODY.
              <span className="text-orange-500 block">
                BUILD YOUR FUTURE.
              </span>
            </h1>

            <p className="text-gray-300 mt-6 text-lg leading-8">
              Tingkatkan kemampuan dan kebugaran tubuhmu bersama
              FITZONE. Mulai perjalanan fitness dan capai tujuanmu
              bersama kami.
            </p>

            <div className="flex gap-4 mt-8 flex-wrap">
              <a
                href="#membership"
                className="bg-orange-500 px-8 py-4 rounded-lg font-bold hover:bg-orange-600"
              >
                GET STARTED
              </a>

              <a
                href="#about"
                className="border border-white px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-black"
              >
                LEARN MORE
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

          <img
            src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1000"
            alt="Interior gym FITZONE"
            className="rounded-2xl w-full h-[400px] object-cover"
          />

          <div>
            <p className="text-orange-500 font-bold tracking-widest">
              ABOUT US
            </p>

            <h2 className="text-4xl md:text-5xl font-black mt-4">
              MORE THAN JUST A <span className="text-orange-500">GYM.</span>
            </h2>

            <p className="text-gray-400 leading-8 mt-6">
              FITZONE merupakan pusat kebugaran yang menyediakan
              fasilitas olahraga modern, program latihan yang
              beragam, serta pelatih profesional untuk membantu
              setiap anggota mencapai tujuan kebugarannya.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-8">
              <div>
                <h3 className="text-3xl font-black text-orange-500">10+</h3>
                <p className="text-gray-400">Professional Trainers</p>
              </div>

              <div>
                <h3 className="text-3xl font-black text-orange-500">20+</h3>
                <p className="text-gray-400">Fitness Programs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLASSES SECTION */}
      <section id="classes" className="py-24 px-6 bg-[#191919]">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-orange-500 font-bold tracking-widest">
              OUR PROGRAMS
            </p>

            <h2 className="text-4xl md:text-5xl font-black mt-3">
              FITNESS <span className="text-orange-500">CLASSES</span>
            </h2>

            <p className="text-gray-400 mt-4">
              Pilih program latihan yang sesuai dengan tujuanmu.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {classes.map((item) => (
              <div
                key={item.id}
                className="bg-[#222222] p-8 rounded-xl border border-white/5 hover:border-orange-500 transition"
              >
                <div className="text-5xl mb-6">{item.icon}</div>

                <h3 className="text-xl font-bold mb-4">
                  {item.name}
                </h3>

                <p className="text-gray-400 text-sm leading-7">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEMBERSHIP SECTION */}
      <section id="membership" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-orange-500 font-bold tracking-widest">
              MEMBERSHIP PLANS
            </p>

            <h2 className="text-4xl md:text-5xl font-black mt-3">
              CHOOSE YOUR <span className="text-orange-500">PLAN</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {memberships.map((item) => (
              <div
                key={item.id}
                className={`p-8 rounded-2xl border ${
                  item.popular
                    ? "border-orange-500 bg-[#222222]"
                    : "border-white/10 bg-[#191919]"
                }`}
              >
                {item.popular && (
                  <span className="text-orange-500 font-bold text-sm">
                    MOST POPULAR
                  </span>
                )}

                <h3 className="text-2xl font-black mt-4">
                  {item.name}
                </h3>

                <div className="mt-5">
                  <span className="text-3xl font-black text-orange-500">
                    Rp{item.price}
                  </span>

                  <span className="text-gray-400">
                    {" "}/ {item.duration}
                  </span>
                </div>

                <div className="border-t border-white/10 my-7" />

                <ul className="space-y-4 text-gray-300">
                  {item.features.map((feature, index) => (
                    <li key={index}>✓ {feature}</li>
                  ))}
                </ul>

                {/* BUTTON BUY MEMBERSHIP */}
                <a
                  href="/membership"
                  className="block text-center mt-8 bg-orange-500 hover:bg-orange-600 py-3 rounded-lg font-bold transition"
                >
                  BUY MEMBERSHIP
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINERS SECTION */}
      <section id="trainers" className="py-24 px-6 bg-[#191919]">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-orange-500 font-bold tracking-widest">
              OUR TEAM
            </p>

            <h2 className="text-4xl md:text-5xl font-black mt-3">
              EXPERT <span className="text-orange-500">TRAINERS</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainers.map((trainer) => (
              <div
                key={trainer.id}
                className="bg-[#222222] rounded-xl overflow-hidden group"
              >
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-80 object-cover group-hover:scale-105 transition duration-500"
                />

                <div className="p-6">
                  <h3 className="text-xl font-bold">
                    {trainer.name}
                  </h3>

                  <p className="text-orange-500 mt-2">
                    {trainer.specialty}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">

          <p className="text-orange-500 font-bold tracking-widest">
            CONTACT US
          </p>

          <h2 className="text-4xl md:text-5xl font-black mt-4">
            READY TO START YOUR{" "}
            <span className="text-orange-500">JOURNEY?</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto leading-8">
            Jangan menunda untuk memulai hidup sehat.
            Hubungi kami dan dapatkan informasi lebih lanjut
            mengenai keanggotaan FITZONE.
          </p>

          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noreferrer"
            className="inline-block bg-orange-500 hover:bg-orange-600 px-10 py-4 rounded-lg font-bold mt-8"
          >
            CONTACT VIA WHATSAPP
          </a>
        </div>
      </section>

      <Footer />

    </main>
  );
}
