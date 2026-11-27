
import Header from "@/components/header";
import Footer from "@/components/footer";
import MembershipCheckout from "@/components/membershipChekout";
import { membershipPlans } from "@/data/membership";

export default function MembershipPage() {
  return (
    <main className="min-h-screen bg-[#111111] text-white">
      <Header />

      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-orange-500 font-bold tracking-widest">
            FITZONE MEMBERSHIP
          </p>

          <h1 className="text-4xl md:text-5xl font-black mt-4">
            COMPLETE YOUR{" "}
            <span className="text-orange-500">PURCHASE</span>
          </h1>

          <p className="text-gray-400 mt-4">
            Lengkapi data untuk membeli membership FITZONE.
          </p>
        </div>

        <MembershipCheckout plans={membershipPlans} />
      </section>

      <Footer />
    </main>
  );
}
