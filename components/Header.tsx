"use client";

import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Menu, X, LogOut } from "lucide-react";
import { useState } from "react";
import { logout } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function Header() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/");
      setIsOpen(false);
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const navLinks = [
    { name: "Resume Builder", href: "/resume-builder" },
    { name: "Resume Templates", href: "/templates" },
    { name: "Resume Help", href: "/help" },
    { name: "Blog", href: "/blog" },
    { name: "Pricing", href: "/pricing" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-100 shadow-sm">
      <nav className="container mx-auto px-4 lg:px-6">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-200">
              <span className="text-white font-bold text-lg md:text-xl">R</span>
            </div>
            <span className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
              ResumeX
            </span>
          </Link>

          {/* Center Navigation - Hidden on mobile */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-6">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                <Link
                  href={link.href}
                  className="px-3 py-2 text-[15px] font-semibold text-slate-700 hover:text-blue-600 transition flex items-center gap-1 group-hover:bg-slate-50/80 rounded-lg"
                >
                  {link.name}
                  <svg className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </Link>
                {/* Simple dropdown indicator appearance */}
              </div>
            ))}
          </div>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            {user ? (
               <Button 
                variant="outline" 
                size="sm" 
                className="border-slate-200 hover:bg-slate-50 font-bold px-6 h-11 rounded-full text-slate-700" 
                onClick={handleLogout}
               >
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            ) : (
              <Link 
                href="/auth/login" 
                className="text-[15px] font-bold text-slate-700 hover:text-blue-600 transition px-4"
              >
                Log In
              </Link>
            )}
            {!user && (
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-200 font-bold px-8 h-12 rounded-full hidden xl:flex">
                <Link href="/auth/signup">Free Signup</Link>
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-6 bg-white border-t border-slate-100 space-y-4 max-h-[calc(100vh-80px)] overflow-y-auto">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block px-4 py-2 text-lg font-semibold text-slate-700 hover:text-blue-600 hover:bg-slate-50"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-6 border-t border-slate-100 px-4 flex flex-col gap-4">
              {user ? (
                <Button className="w-full bg-slate-100 text-slate-700 hover:bg-slate-200 h-12 rounded-full font-bold" onClick={handleLogout}>
                   <LogOut className="mr-2 h-4 w-4" />
                   Logout
                </Button>
              ) : (
                <>
                  <Button variant="outline" asChild className="w-full border-slate-200 h-12 rounded-full font-bold">
                    <Link href="/auth/login" onClick={() => setIsOpen(false)}>Log In</Link>
                  </Button>
                  <Button asChild className="w-full bg-blue-600 h-12 rounded-full font-bold">
                    <Link href="/auth/signup" onClick={() => setIsOpen(false)}>Free Signup</Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

