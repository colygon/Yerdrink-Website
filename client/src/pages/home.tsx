import Navbar from "@/components/yerdrink/Navbar";
import Hero from "@/components/yerdrink/Hero";
import About from "@/components/yerdrink/About";
import Ingredients from "@/components/yerdrink/Ingredients";
import Comparison from "@/components/yerdrink/Comparison";
import Mission from "@/components/yerdrink/Mission";
import Social from "@/components/yerdrink/Social";
import Ambassador from "@/components/yerdrink/Ambassador";
import Wholesale from "@/components/yerdrink/Wholesale";
import Press from "@/components/yerdrink/Press";
import Footer from "@/components/yerdrink/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-foreground selection:bg-primary/30 font-sans overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Ingredients />
        <Comparison />
        <Mission />
        <Social />
        <Ambassador />
        <Wholesale />
        <Press />
      </main>
      <Footer />
    </div>
  );
}
