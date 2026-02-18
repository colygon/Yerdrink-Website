import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import FollowUs from "@/components/landing/FollowUs";
import WhatIsYerdrink from "@/components/landing/WhatIsYerdrink";
import IngredientsBreakdown from "@/components/landing/IngredientsBreakdown";
import WhyItsDifferent from "@/components/landing/WhyItsDifferent";
import Mission from "@/components/landing/Mission";
import SocialFeed from "@/components/landing/SocialFeed";
import Ambassador from "@/components/landing/Ambassador";
import Wholesale from "@/components/landing/Wholesale";
import Press from "@/components/landing/Press";
import DeepSeaElectrolytes from "@/components/landing/DeepSeaElectrolytes";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-black overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <FollowUs />
        <WhatIsYerdrink />
        <IngredientsBreakdown />
        <DeepSeaElectrolytes />
        <WhyItsDifferent />
        <Mission />
        <SocialFeed />
        <Ambassador />
        <Wholesale />
        <Press />
      </main>
      <Footer />
    </div>
  );
}
