"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft, Ghost, Search, MapPin } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-4 overflow-hidden relative">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50 rounded-full blur-[100px] -z-10 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-50 rounded-full blur-[100px] -z-10 -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-3xl w-full text-center space-y-12">
        {/* Error Code / Visual */}
        <div className="relative">
          <h1 className="text-[12rem] md:text-[20rem] font-black text-slate-900 leading-none select-none tracking-tighter opacity-[0.03]">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
                <Ghost size={120} className="text-blue-600 animate-float" />
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-16 h-4 bg-slate-900/5 rounded-full blur-md animate-pulse" />
            </div>
          </div>
        </div>

        {/* Messaging */}
        <div className="relative space-y-6 px-4">
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-full text-sm font-bold border border-red-100 mb-4">
            <MapPin size={16} /> Error 404: Page not found
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight">
            Oops! You've gone <br /> <span className="text-blue-600">off-track</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-500 font-medium max-w-xl mx-auto leading-relaxed">
            The page you're looking for was either deleted, moved, or never existed in the first place. 
            Let's get you back to the right place.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="h-16 px-10 bg-blue-600 hover:bg-blue-700 rounded-2xl font-black text-lg shadow-xl shadow-blue-200 w-full sm:w-auto">
            <Link href="/" className="flex items-center gap-2">
              <Home size={20} /> Back to Homepage
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="h-16 px-10 border-2 border-slate-200 hover:bg-white rounded-2xl font-bold w-full sm:w-auto">
            <Link href="/contact" className="flex items-center gap-2">
              <Search size={20} /> Contact Support
            </Link>
          </Button>
        </div>

        {/* Quick Links */}
        <div className="pt-8 flex items-center justify-center gap-8 text-sm font-bold text-slate-400">
           <Link href="/resume-builder" className="hover:text-blue-600 transition">Resume Builder</Link>
           <span className="w-1 h-1 bg-slate-200 rounded-full" />
           <Link href="/templates" className="hover:text-blue-600 transition">Templates</Link>
           <span className="w-1 h-1 bg-slate-200 rounded-full" />
           <Link href="/blog" className="hover:text-blue-600 transition">Career Blog</Link>
        </div>
      </div>
    </div>
  );
}
