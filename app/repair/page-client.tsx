"use client";

import { useRouter } from "next/navigation";

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card } from '@/components/ui/card';
import { Laptop, Monitor } from 'lucide-react';

export const PageClient = () => {
  const router = useRouter();

  const categories = [
    {
      icon: Laptop,
      title: 'Laptop Repair',
      description: 'Get your laptop repaired by expert technicians',
      category: 'laptop',
      gradient: 'from-card to-card/50',
      iconColor: 'text-primary',
      iconBg: 'bg-primary/10'
    },
    {
      icon: Monitor,
      title: 'Desktop Repair',
      description: 'Professional desktop computer repair services',
      category: 'desktop',
      gradient: 'from-card to-card/50',
      iconColor: 'text-primary',
      iconBg: 'bg-primary/10'
    }
  ];

  return (
    <>
      

      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 py-12 md:py-20">
          <div className="container max-w-5xl">
            <h1 className="mb-4 text-3xl font-bold tracking-tight text-center">
              Laptop &amp; Desktop Repair in Bangalore
            </h1>
            <p className="mb-12 text-center text-muted-foreground">
              Choose your laptop or desktop to request repair in Bangalore. Share the fault and model so our team can discuss diagnosis and service availability.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {categories.map((category) => (
                <Card
                  key={category.category}
                  className={`group relative overflow-hidden rounded-3xl border-2 border-border hover:border-primary transition-all duration-300 hover:shadow-xl hover:scale-105 bg-gradient-to-br ${category.gradient} hover:bg-gradient-to-br hover:from-primary/5 hover:to-card/50 cursor-pointer`}
                  onClick={() => router.push(`/repair/brands?category=${category.category}`)}
                >
                  <div className="p-8 space-y-6">
                    <div className={`w-16 h-16 rounded-2xl ${category.iconBg} flex items-center justify-center group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300 mx-auto`}>
                      <category.icon className={`w-8 h-8 ${category.iconColor}`} />
                    </div>

                    <div className="text-center">
                      <h3 className="text-xl font-bold mb-2">{category.title}</h3>
                      <p className="text-sm text-muted-foreground">{category.description}</p>
                    </div>
                  </div>

                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
                </Card>
              ))}
            </div>
          </div>
          <section className="container mt-12 max-w-5xl">
            <div className="rounded-2xl border bg-card p-6">
              <h2 className="text-2xl font-semibold">What to include in your repair enquiry</h2>
              <p className="mt-4 leading-7 text-muted-foreground">Tell us the full model and whether the problem affects startup, charging, the screen, keyboard, or everyday performance. Mention liquid exposure, accidental damage, and earlier repairs. Describe when the fault occurs rather than assuming a part needs replacement.</p>
              <h2 className="mt-6 text-xl font-semibold">Confirm diagnosis and cost before repair</h2>
              <p className="mt-3 leading-7 text-muted-foreground">Ask about inspection charges, replacement parts, estimated turnaround, and any warranty on the proposed work. Back up accessible files before service. If the computer will not start, tell the team whether preserving data is a priority before approving work.</p>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

