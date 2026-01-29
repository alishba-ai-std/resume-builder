"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Check, Sparkles, Heart, ShieldCheck, Zap } from "lucide-react";

export default function Pricing() {
  return (
    <>
      <Header />
      <main className="bg-white">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50 -z-10" />
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto space-y-6">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold border border-blue-100">
                <Sparkles size={16} />
                100% Free Forever
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
                Premium Features, <span className="text-blue-600">Zero Cost</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
                No credit card, no hidden fees, no tiers. Everything we build is included 
                in our one and only plan: The Free Plan.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing Card Section */}
        <section className="py-24 bg-slate-50 border-y border-slate-100">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white border border-slate-200 rounded-[3rem] p-8 md:p-16 shadow-2xl shadow-slate-200/50 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8">
                   <span className="bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full">Best Value</span>
                </div>
                
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div className="space-y-8">
                    <div className="space-y-2">
                       <h2 className="text-3xl font-bold text-slate-900">The Everything Plan</h2>
                       <p className="text-slate-500">Full access to all AI features</p>
                    </div>
                    
                    <div className="flex items-baseline gap-1">
                       <span className="text-6xl font-extrabold text-slate-900">$0</span>
                       <span className="text-slate-400 font-medium">/ forever</span>
                    </div>

                    <div className="space-y-4 pt-4">
                       <Button asChild size="lg" className="w-full h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 text-lg font-bold shadow-xl shadow-blue-200">
                          <Link href="/auth/signup">Get Started Now</Link>
                       </Button>
                       <p className="text-center text-xs text-slate-400">No payment method required</p>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-[2rem] p-8 border border-slate-200/50 space-y-6">
                    <h4 className="font-bold text-slate-900 flex items-center gap-2">
                       <Check size={18} className="text-blue-600" />
                       What's included:
                    </h4>
                    <ul className="space-y-4">
                      {[
                        "Unlimited Resume Documents",
                        "AI Content Generation",
                        "Premium ATS Templates",
                        "Real-time PDF Export",
                        "Application Tracking",
                        "Expert Career Guides",
                        "No Watermarks",
                        "Multi-language Support"
                      ].map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-slate-600 text-sm">
                           <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                           {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-slate-900 mb-16">Why We Stay Free</h2>
            <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
              <div className="space-y-4 text-center">
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                   <Heart size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Mission Focused</h3>
                <p className="text-slate-600 leading-relaxed">
                  We believe that professional growth shouldn't be gated by financial ability.
                </p>
              </div>
              <div className="space-y-4 text-center">
                <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                   <ShieldCheck size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Transparency</h3>
                <p className="text-slate-600 leading-relaxed">
                  No hidden costs, no premium tiers, no selling your personal data.
                </p>
              </div>
              <div className="space-y-4 text-center">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                   <Zap size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Community Built</h3>
                <p className="text-slate-600 leading-relaxed">
                  Powered by open-source passion and a desire to help people succeed.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20">
          <div className="container mx-auto px-4 text-center bg-slate-900 rounded-[3rem] p-16 text-white overflow-hidden relative">
            <div className="absolute top-0 left-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -ml-32 -mt-32" />
            <div className="relative z-10 space-y-8 max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold">Land your dream job today</h2>
              <p className="text-slate-400 text-lg">
                Stop worrying about costs and start focusing on your career. 
                Everything you need is right here, 100% free.
              </p>
              <Button asChild size="lg" className="h-14 px-10 text-lg bg-blue-600 hover:bg-blue-700 rounded-2xl">
                <Link href="/auth/signup">Get Started for Free</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
