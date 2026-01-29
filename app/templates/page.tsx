"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Search, Layout, Sparkles, ArrowRight } from "lucide-react";

export default function TemplatesPage() {
  const categories = ["All", "Professional", "Modern", "Creative", "Minimalist", "Classic"];
  
  const templates = [
    {
      id: "professional",
      name: "Executive Professional",
      description: "Clean, organized layout perfect for corporate roles.",
      image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2070&auto=format&fit=crop",
      tag: "Recruiter's Choice"
    },
    {
      id: "modern",
      name: "Modern Tech",
      description: "Bold typography and tech-forward design elements.",
      image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2070&auto=format&fit=crop",
      tag: "Trending"
    },
    {
      id: "creative",
      name: "Creative Portfolio",
      description: "Dynamic layout for designers and creative thinkers.",
      image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2070&auto=format&fit=crop",
      tag: "Best for Designers"
    },
    {
      id: "minimalist",
      name: "Simple Minimal",
      description: "Focus purely on content with zero distractions.",
      image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2070&auto=format&fit=crop",
      tag: "Global Standard"
    },
    {
      id: "classic",
      name: "Harvard Classic",
      description: "Traditional academic format that never goes out of style.",
      image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2070&auto=format&fit=crop",
      tag: "Academic"
    },
    {
      id: "executive",
      name: "Senior Management",
      description: "Complex layout showing 10+ years of experience elegantly.",
      image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2070&auto=format&fit=crop",
      tag: "Premium"
    }
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-50 pt-32 pb-24">
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Header Section */}
          <div className="text-center mb-16 space-y-4">
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight">
              Job-winning <span className="text-blue-600">resume templates</span>
            </h1>
            <p className="text-lg text-slate-500 font-medium max-w-2xl mx-auto">
              Each template is expertly designed and follows the exact "resume rules" hiring managers look for. 
              Pick one and start building for free.
            </p>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar w-full md:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all border whitespace-nowrap ${
                    cat === "All" 
                      ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200" 
                      : "bg-white border-slate-200 text-slate-600 hover:border-blue-400"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search templates..." 
                className="w-full h-12 pl-12 pr-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none font-medium shadow-sm"
              />
            </div>
          </div>

          {/* Templates Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {templates.map((template) => (
              <div key={template.id} className="group flex flex-col h-full bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <div className="relative aspect-[3/4] overflow-hidden bg-slate-100">
                  <img 
                    src={template.image} 
                    alt={template.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    <Button asChild className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 bg-blue-600 hover:bg-blue-700 h-14 px-8 rounded-2xl font-black shadow-xl">
                      <Link href="/resume-builder">Use This Template</Link>
                    </Button>
                  </div>
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-blue-600 border border-blue-100">
                    {template.tag}
                  </div>
                </div>
                <div className="p-6 space-y-2 flex-grow">
                  <h3 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                    {template.name}
                  </h3>
                  <p className="text-slate-500 font-medium text-sm leading-relaxed">
                    {template.description}
                  </p>
                </div>
                <div className="px-6 pb-6 mt-auto">
                   <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                      <div className="flex items-center gap-1 text-emerald-500 font-bold text-xs">
                        <Sparkles size={14} /> ATS-Friendly
                      </div>
                      <Link href="/resume-builder" className="text-slate-400 hover:text-blue-600 transition items-center gap-1 flex text-sm font-bold">
                        Preview <ArrowRight size={14} />
                      </Link>
                   </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-24 bg-blue-600 rounded-[2.5rem] p-12 text-center text-white relative overflow-hidden shadow-2xl">
             <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32" />
             <div className="relative z-10 space-y-6">
                <h2 className="text-3xl md:text-5xl font-black">Can't decide on a template?</h2>
                <p className="text-blue-100 font-medium max-w-xl mx-auto">
                  Don't worry, you can always change your template anytime. Even after you've finished writing.
                </p>
                <Button asChild size="lg" className="h-16 px-12 bg-white text-blue-600 hover:bg-slate-100 rounded-2xl font-black text-lg shadow-2xl">
                   <Link href="/resume-builder">Start with a random template</Link>
                </Button>
             </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
