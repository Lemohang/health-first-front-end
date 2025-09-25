import Cta from "@/components/home/cta";
import Footer from "@/components/home/footer";
import Navbar from "@/components/home/header";
import Hero from "@/components/home/hero";
import  ClientReview  from "@/components/home/client_review";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero/>
      <Cta/>
      <ClientReview />
      <Footer/>
    </div>
  );
}
