"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FileText, Mail, MessageSquare, Zap, Target, Star, ChevronRight, ArrowRight } from "lucide-react";

export default function HelpPage() {
  const guides = [
    {
      title: "Resumes",
      icon: <FileText className="text-blue-600" />,
      links: [
        "How to Write a Resume",
        "Resume Layouts",
        "Resume Objectives",
        "Resume Skills",
        "Resume Summary"
      ]
    },
    {
      title: "Cover Letters",
      icon: <Mail className="text-purple-600" />,
      links: [
        "How to Write a Cover Letter",
        "Cover Letter Format",
        "Closing a Cover Letter",
        "Cover Letter Opening"
      ]
    },
    {
      title: "Interviews",
      icon: <MessageSquare className="text-emerald-600" />,
      links: [
        "Interview Questions",
        "Personal Branding",
        "Thank You Emails",
        "Phone Interviews"
      ]
    }
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen pt-32 pb-24 bg-white">
        {/* Hero Section */}
        <section className="container mx-auto px-4 max-w-7xl mb-24">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-8">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-bold border border-blue-100">
                <Star size={16} className="fill-blue-600" /> Professional Career Advice
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-tight">
                Everything you need <br /> to <span className="text-blue-600">get hired</span>
              </h1>
              <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-xl">
                Our career experts share the secrets of successful job hunting. 
                From writing your first resume to negotiating your salary.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="h-16 px-10 bg-blue-600 hover:bg-blue-700 rounded-2xl font-black text-lg shadow-xl shadow-blue-200">
                  Browse All Guides
                </Button>
                <div className="flex items-center gap-4 text-slate-400 font-bold px-4">
                  Over 1,000+ Articles Written
                </div>
              </div>
            </div>
            <div className="flex-1 w-full max-w-xl">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 hover:border-blue-200 transition-all">
                    <Zap className="text-blue-600 mb-4" size={32} />
                    <h3 className="font-bold text-lg mb-2">Fast Results</h3>
                    <p className="text-sm text-slate-500 font-medium">Get hired 2x faster with our proven strategies.</p>
                  </div>
                  <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 hover:border-blue-200 transition-all">
                    <Target className="text-emerald-600 mb-4" size={32} />
                    <h3 className="font-bold text-lg mb-2">Targeted Help</h3>
                    <p className="text-sm text-slate-500 font-medium">Guides tailored to specific industries.</p>
                  </div>
                </div>
                <div className="space-y-4 mt-8">
                  <div className="bg-slate-900 p-8 rounded-[2rem] text-white shadow-2xl">
                    <Star className="text-yellow-400 mb-4 fill-yellow-400" size={32} />
                    <h3 className="font-bold text-lg mb-2">Expert Advice</h3>
                    <p className="text-sm text-slate-400 font-medium">Articles reviewed by HR professionals.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="bg-slate-50 py-24">
          <div className="container mx-auto px-4 max-w-7xl">
            <h2 className="text-3xl md:text-5xl font-black text-center mb-16 text-slate-900">Popular Help Topics</h2>
            <div className="grid md:grid-cols-3 gap-10">
              {guides.map((section) => (
                <div key={section.title} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all h-full flex flex-col">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8">
                    {section.icon}
                  </div>
                  <h3 className="text-2xl font-black mb-6 text-slate-900">{section.title}</h3>
                  <ul className="space-y-4 flex-grow">
                    {section.links.map((link) => (
                      <li key={link}>
                        <Link 
                          href="#" 
                          className="group flex items-center justify-between text-slate-500 hover:text-blue-600 font-bold transition-all text-[15px]"
                        >
                          {link}
                          <ChevronRight size={16} className="text-slate-200 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-8 mt-8 border-t border-slate-50">
                    <Link href="#" className="inline-flex items-center gap-2 text-blue-600 font-black text-sm hover:gap-3 transition-all">
                      See All {section.title} <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter / CTA */}
        <section className="py-24 container mx-auto px-4 max-w-4xl text-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-black text-slate-900 tracking-tight">Still have questions?</h2>
              <p className="text-lg text-slate-500 font-medium max-w-xl mx-auto">
                Our support team is always ready to help you with your resume or job search strategy.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="outline" size="lg" className="h-16 px-10 border-2 border-slate-200 rounded-2xl font-bold">
                  Visit Help Center
                </Button>
                <Button size="lg" className="h-16 px-10 bg-blue-600 hover:bg-blue-700 rounded-2xl font-black text-lg shadow-xl shadow-blue-200">
                  <Link href="/contact">Contact Support</Link>
                </Button>
              </div>
            </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
