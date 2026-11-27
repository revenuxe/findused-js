"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategorySection from "@/components/CategorySection";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Stats from "@/components/Stats";
import ProcessSteps from "@/components/ProcessSteps";
import TrustSignals from "@/components/TrustSignals";
import { BrandsSection } from "@/components/BrandsSection";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import FAQ from "@/components/FAQ";
import LaptopSellingGuide from "@/components/LaptopSellingGuide";
import QuickLinks from "@/components/QuickLinks";

export function LaptopHome() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero
          title={<>Sell Your Used Laptop <span className="text-primary">in Bangalore</span></>}
          description="Sell your old laptop or desktop online in Bangalore. Get a quote, free doorstep pickup, and payment after device verification. Trusted by 500+ happy customers."
        />

        <CategorySection />
        <Stats />
        <BrandsSection />
        <Features />
        <LaptopSellingGuide />
        <FAQ />
      </main>
      <QuickLinks />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
