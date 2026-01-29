"use client";

import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Resume",
      links: [
        { name: "Resume Builder", href: "/resume-builder" },
        { name: "Resume Templates", href: "/templates" },
        { name: "Resume Examples", href: "/examples" },
        { name: "Resume Format", href: "/format" },
        { name: "How to Write a Resume", href: "/how-to-write" },
        { name: "Resume Checker", href: "/checker" },
        { name: "Resume Help", href: "/help" },
      ],
    },
    {
      title: "CV",
      links: [
        { name: "CV Builder", href: "/cv-builder" },
        { name: "CV Templates", href: "/cv-templates" },
        { name: "CV Examples", href: "/cv-examples" },
        { name: "CV Format", href: "/cv-format" },
        { name: "How to Write a CV", href: "/how-to-write-cv" },
        { name: "CV Help", href: "/cv-help" },
      ],
    },
    {
      title: "Cover Letter",
      links: [
        { name: "Cover Letter Builder", href: "/cl-builder" },
        { name: "Cover Letter Templates", href: "/cl-templates" },
        { name: "Cover Letter Examples", href: "/cl-examples" },
        { name: "Cover Letter Format", href: "/cl-format" },
        { name: "How to Write a Cover Letter", href: "/how-to-write-cl" },
        { name: "Cover Letter Help", href: "/cl-help" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "About", href: "/about" },
        { name: "Contact", href: "/contact" },
        { name: "Editorial Guidelines", href: "/guidelines" },
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
        { name: "Cookies Directory", href: "/cookies" },
      ],
    },
  ];

  return (
    <footer className="bg-[#0f172a] text-slate-400 pt-20 pb-10">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 mb-20">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
                <span className="text-white font-bold text-sm">R</span>
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                ResumeX
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-8 max-w-xs">
              The professional resume builder used by over 10 million job seekers worldwide. 
              Build a perfect resume in minutes.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-white transition">
                <Linkedin size={20} />
              </a>
              <a href="#" className="hover:text-white transition">
                <Github size={20} />
              </a>
            </div>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm hover:text-white transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="pt-10 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-4 text-xs">
            <span>© {currentYear} ResumeX Inc. All rights reserved.</span>
            <div className="hidden md:block w-px h-3 bg-slate-700 mx-2" />
            <div className="flex gap-4">
              <Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white transition">Terms of Use</Link>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-600 mr-2">Powered By</span>
            <div className="flex items-center gap-1 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition duration-300">
               <span className="text-white font-black text-lg">AI</span>
               <span className="text-blue-500 font-black text-lg">ResumeX</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

