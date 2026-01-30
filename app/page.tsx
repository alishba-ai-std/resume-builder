"use client";
// Force refresh: 2026-01-30T03:13:00Z


import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { 
  Zap, 
  Star, 
  ArrowRight, 
  ShieldCheck, 
  Globe, 
  Sparkles,
  Layout,
  FileDown
} from "lucide-react";

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  // Removed automatic redirect to dashboard to allow logged-in users to view the homepage


  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <>
      <Header />
      <main className="bg-white overflow-hidden pt-20">
        {/* Modern Hero Section */}
        <section className="relative px-4 pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2 opacity-60" />
          <div className="container mx-auto max-w-7xl">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="flex-1 text-center lg:text-left space-y-8">
                <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-bold border border-blue-100">
                  <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
                  Over 1,118,736 resumes created yesterday
                </div>
                <h1 className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 leading-[1.05]">
                  This resume builder <br className="hidden md:block" />
                  gets you <span className="text-blue-600 underline decoration-blue-200 underline-offset-8">a remote job</span>
                </h1>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                  Build a professional resume that catches the eye of employers. 
                  Our AI helps you highlight your strengths and get noticed.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                  <Button asChild size="lg" className="h-16 px-10 text-lg bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-200 rounded-2xl font-bold group">
                    <Link href="/resume-builder" className="flex items-center gap-2">
                      Start building <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="h-16 px-10 text-lg border-2 border-slate-200 hover:bg-slate-50 rounded-2xl font-bold">
                    <Link href="/templates">See templates</Link>
                  </Button>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-3 mt-8">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 overflow-hidden ring-4 ring-slate-50">
                        <img src={`https://i.pravatar.cc/100?u=user${i}`} alt="user" />
                      </div>
                    ))}
                  </div>
                  <div className="text-sm font-bold text-slate-600">
                    Trusted by <span className="text-slate-900">4,500,000+</span> users
                  </div>
                </div>
              </div>
              
              <div className="flex-1 relative lg:mt-0 mt-12 w-full max-w-2xl mx-auto lg:max-w-none">
                <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
                  <img 
                    src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2070&auto=format&fit=crop" 
                    className="w-full h-auto object-cover" 
                    alt="Resume Editor Preview" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/5 to-transparent pointer-events-none" />
                </div>
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-yellow-400/10 rounded-full blur-2xl animate-pulse" />
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl animate-pulse delay-700" />
              </div>
            </div>
          </div>
        </section>

        {/* Feature Highlights Grid */}
        <section className="py-24 bg-[#f8fafc]">
          <div className="container mx-auto max-w-7xl px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-16">
              Plan your next career move
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Professional Templates",
                  desc: "Recruiter-approved templates that work across all industries and seniority levels.",
                  icon: <Layout className="text-blue-600" size={32} />,
                  bgColor: "bg-blue-50"
                },
                {
                  title: "Resume Builder",
                  desc: "Intuitive interface that guides you every step of the way to create a perfect resume.",
                  icon: <Zap className="text-purple-600" size={32} />,
                  bgColor: "bg-purple-50"
                },
                {
                  title: "Expert Tips",
                  desc: "Get industry-specific advice and keyword optimization to beat the ATS bots.",
                  icon: <Sparkles className="text-emerald-600" size={32} />,
                  bgColor: "bg-emerald-50"
                }
              ].map((feature, i) => (
                <div key={i} className="group bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                  <div className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-8 mx-auto group-hover:scale-110 transition-transform`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-black mb-4 text-slate-900">{feature.title}</h3>
                  <p className="text-slate-500 font-medium leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Template Showcase Section */}
        <section className="py-24 overflow-hidden bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Build modern resumes today</h2>
            <p className="text-lg text-slate-500 font-medium max-w-2xl mx-auto">
              Our templates are designed to be ATS-friendly and visually stunning to help you land the interview.
            </p>
          </div>
          <div className="flex gap-8 px-4 overflow-x-auto pb-12 snap-x no-scrollbar">
             {[
               { img: "/images/templates/professional.png", name: "Professional" },
               { img: "/images/templates/modern.png", name: "Modern" },
               { img: "/images/templates/creative.png", name: "Creative" },
               { img: "/images/templates/professional.png", name: "Executive" },
               { img: "/images/templates/modern.png", name: "Tech" },
               { img: "/images/templates/creative.png", name: "Portfolio" }
             ].map((t, i) => (
               <div key={i} className="relative flex-none w-64 md:w-80 h-[400px] md:h-[500px] bg-slate-100 rounded-2xl overflow-hidden shadow-lg border border-slate-200 snap-center hover:scale-105 transition-transform duration-500 cursor-pointer group">
                  <img src={t.img} className="w-full h-full object-cover object-top hover:object-center transition-all duration-1000" alt={`${t.name} Resume Template`} />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent pt-12">
                    <p className="text-white font-bold text-center translate-y-4 group-hover:translate-y-0 transition-transform">{t.name}</p>
                  </div>
               </div>
             ))}
          </div>
        </section>

        {/* Value Propositions Group */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4 max-w-7xl">
             <h2 className="text-3xl md:text-5xl font-black text-center mb-20">Why everyone is using our builder</h2>
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  { title: "ATS-friendly", desc: "Our templates are tested against major Applicant Tracking Systems to ensure your content is parsed correctly.", icon: <ShieldCheck className="text-blue-500" /> },
                  { title: "Multi-format export", desc: "Download your resume in PDF, Word, or plain text formats with one click.", icon: <FileDown className="text-purple-500" /> },
                  { title: "Free forever", desc: "We offer a premium experience without the premium price tag. No hidden costs.", icon: <Globe className="text-emerald-500" /> },
                  { title: "AI suggestions", desc: "Get real-time feedback and keyword suggestions to improve your resume score.", icon: <Sparkles className="text-yellow-500" /> },
                  { title: "Easy editing", desc: "Simple drag-and-drop interface makes customizing your layout a breeze.", icon: <Layout className="text-pink-500" /> },
                  { title: "Privacy first", desc: "Your data is secure and never sold. You have full control over your information.", icon: <ShieldCheck className="text-indigo-500" /> },
                ].map((val, i) => (
                  <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 hover:border-blue-200 transition-all flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center">
                      {val.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-black mb-2 text-slate-800">{val.title}</h4>
                      <p className="text-sm text-slate-500 leading-relaxed font-medium">{val.desc}</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </section>

        {/* Big CTA Section with Images */}
        <section className="py-24 bg-blue-600 text-white overflow-hidden relative">
           <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white translate-x-1/2 -translate-y-1/2 rounded-full opacity-5 blur-[120px]" />
           <div className="container mx-auto px-4 max-w-7xl flex flex-col md:flex-row items-center gap-16 relative">
              <div className="flex-1 space-y-8">
                <h2 className="text-4xl md:text-6xl font-black leading-[1.1]">Create the interview-winning resume</h2>
                <p className="text-xl text-blue-100 font-medium max-w-xl">
                  Stop struggling with formatting. Spend more time preparing for your next interview and less time on Word documents.
                </p>
                <div className="flex items-center gap-4">
                  {[1,2,3].map(i => (
                    <div key={i} className="flex flex-col items-center">
                       <span className="text-2xl font-black">1.5M+</span>
                       <span className="text-sm font-bold opacity-80 uppercase tracking-widest text-[10px]">Job Seekers</span>
                    </div>
                  ))}
                </div>
                <Button asChild size="lg" className="h-16 px-12 bg-white text-blue-600 hover:bg-slate-100 rounded-2xl font-black text-lg shadow-2xl">
                   <Link href="/auth/signup">Built your resume now</Link>
                </Button>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-4 -mr-20 transform rotate-6 scale-110">
                 <div className="space-y-4">
                    <div className="h-64 bg-slate-100 rounded-xl shadow-xl border-l-[12px] border-blue-400" />
                    <div className="h-64 bg-slate-100 rounded-xl shadow-xl border-l-[12px] border-emerald-400" />
                 </div>
                 <div className="space-y-4 -mt-12">
                    <div className="h-64 bg-slate-100 rounded-xl shadow-xl border-l-[12px] border-purple-400" />
                    <div className="h-64 bg-slate-100 rounded-xl shadow-xl border-l-[12px] border-yellow-400" />
                 </div>
              </div>
           </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-white">
           <div className="container mx-auto px-4 max-w-7xl">
              <div className="text-center mb-16">
                 <div className="flex items-center justify-center gap-1 text-emerald-500 mb-4">
                    {[1,2,3,4,5].map(i => <Star key={i} fill="currentColor" size={24} />)}
                 </div>
                 <h2 className="text-3xl md:text-5xl font-black text-slate-800">Loved by 10+ million customers</h2>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                 {[
                   { name: "John Doe", text: "I landed my dream job at Google thanks to this resume builder. It's incredibly easy to use and looks professional.", role: "Software Engineer", img: "https://i.pravatar.cc/150?u=john" },
                   { name: "Sarah Smith", text: "The templates are amazing. I was able to customize it exactly how I wanted and got 3 interviews in one week.", role: "Marketing Specialist", img: "https://i.pravatar.cc/150?u=sarah" },
                   { name: "Emily White", text: "This is hands down the best resume builder available. The AI suggestions were a game changer for me!", role: "Product Designer", img: "https://i.pravatar.cc/150?u=emily" }
                 ].map((t, i) => (
                   <div key={i} className="bg-slate-50 p-8 rounded-3xl border border-slate-100 space-y-4 hover:shadow-lg transition-shadow">
                      <p className="text-slate-600 font-medium italic leading-relaxed">"{t.text}"</p>
                      <div className="flex items-center gap-4 pt-2">
                         <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full border-2 border-white shadow-sm" />
                         <div>
                            <div className="font-black text-slate-900">{t.name}</div>
                            <div className="text-xs text-blue-600 font-bold uppercase tracking-wider">{t.role}</div>
                         </div>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </section>

        {/* FAQ */}
        <section className="py-24 bg-[#0f172a] text-white">
           <div className="container mx-auto px-4 max-w-3xl">
              <h2 className="text-3xl md:text-5xl font-black text-center mb-16">Frequently Asked Questions</h2>
              <div className="space-y-4">
                 {[
                   { q: "Is it really free?", a: "Yes, our basic plan is free forever with no hidden costs. You can download your resume in PDF format with no watermarks." },
                   { q: "How many resumes can I create?", a: "With our free plan, you can create up to 3 resumes. Premium users enjoy unlimited resume creation." },
                   { q: "Is my data secure?", a: "Absolutely. We use industry-standard encryption to protect your personal information and resume data." },
                   { q: "Can I download as PDF?", a: "Yes, you can export your resume as a high-quality PDF, ready to be sent to employers." }
                 ].map((faq, i) => (
                   <details key={i} className="group bg-slate-800/50 rounded-2xl border border-slate-700/50 overflow-hidden">
                      <summary className="p-6 cursor-pointer list-none flex justify-between items-center bg-slate-800/20 hover:bg-slate-800/40 transition-colors">
                         <span className="font-black text-lg">{faq.q}</span>
                         <span className="group-open:rotate-180 transition-transform duration-300">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                         </span>
                      </summary>
                      <div className="p-6 text-slate-400 font-medium text-lg border-t border-slate-700/30">
                         {faq.a}
                      </div>
                   </details>
                 ))}
              </div>
           </div>
        </section>

        {/* Join Now CTA */}
        <section className="py-24">
           <div className="container mx-auto px-4 max-w-6xl">
              <div className="bg-slate-100 rounded-[3rem] p-10 md:p-20 flex flex-col lg:flex-row items-center gap-12 overflow-hidden relative">
                 <div className="flex-1 space-y-8 relative z-10">
                    <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-[1.1]">Join over 6,854,235 people making a better resume today</h2>
                    <Button asChild size="lg" className="h-16 px-12 bg-blue-600 hover:bg-blue-700 rounded-2xl font-black text-lg shadow-xl shadow-blue-200">
                       <Link href="/auth/signup">Join now</Link>
                    </Button>
                 </div>
                 <div className="flex-1 relative">
                    <div className="w-80 h-80 md:w-[450px] md:h-[450px] bg-white rounded-full mx-auto overflow-hidden border-[12px] border-white shadow-2xl">
                       <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1974&auto=format&fit=crop" className="w-full h-full object-cover" alt="Join Happy Person" />
                    </div>
                    <div className="absolute top-0 right-0 p-4 bg-white rounded-2xl shadow-xl">
                       <img src="https://www.google.com/favicon.ico" className="w-8 h-8" alt="Google" />
                    </div>
                    <div className="absolute bottom-10 left-0 p-4 bg-white rounded-2xl shadow-xl">
                       <img src="https://www.amazon.com/favicon.ico" className="w-8 h-8" alt="Amazon" />
                    </div>
                 </div>
              </div>
           </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
