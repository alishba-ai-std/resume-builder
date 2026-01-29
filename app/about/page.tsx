import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Check, Sparkles, Users } from "lucide-react";

export const metadata = {
  title: "About ResumeX - AI Resume Builder",
  description:
    "Learn about ResumeX, the AI-powered resume builder helping professionals land their dream jobs.",
};

export default function About() {
  return (
    <>
      <Header />
      <main className="bg-white">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50 -z-10" />
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto space-y-6">
              <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
                About <span className="text-blue-600">ResumeX</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                Empowering professionals to create winning resumes with AI
                technology. 100% free. Always.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-24">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="space-y-20">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold text-slate-900">Our Mission</h2>
                  <p className="text-slate-600 text-lg leading-relaxed">
                    ResumeX was created with a simple mission: to democratize
                    professional resume building. We believe that everyone
                    deserves access to world-class resume tools, regardless of
                    their background or budget.
                  </p>
                  <p className="text-slate-600 text-lg leading-relaxed font-semibold">
                    That's why everything we build is 100% free, forever.
                  </p>
                </div>
                <div className="bg-blue-600 rounded-3xl p-8 text-white relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
                   <h3 className="text-2xl font-bold mb-4">The Result?</h3>
                   <p className="text-blue-100 italic">
                     "Over 1M resumes created and thousands of success stories. We've helped people land roles at Google, Meta, and startups worldwide."
                   </p>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-12 text-center text-slate-900">Why We Started</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  {[
                    "Generic templates that don't stand out in today's market",
                    "ATS systems rejecting qualified candidates due to formatting",
                    "No guidance on how to present complex skills effectively",
                    "Expensive services that exploit vulnerable job seekers"
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold">!</div>
                      <p className="text-slate-700 font-medium">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-12 text-center text-slate-900">Our Solution</h2>
                <div className="bg-slate-900 rounded-[2.5rem] p-12 text-white text-center space-y-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl -mr-32 -mt-32" />
                  <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed relative z-10">
                    ResumeX combines cutting-edge AI technology with professional design. 
                    Our AI helps you craft content that resonates with recruiters while 
                    ensuring full ATS compatibility.
                  </p>
                  <div className="flex justify-center gap-4 pt-4 relative z-10">
                    <span className="bg-blue-600 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Free Forever</span>
                    <span className="bg-slate-800 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">AI Assisted</span>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-12 text-center text-slate-900">Our Values</h2>
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                       <Check size={24} />
                    </div>
                    <h3 className="font-bold text-xl mb-4 text-slate-900">Accessibility</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Free tools for everyone to build professional resumes regardless of their financial status.
                    </p>
                  </div>
                  <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition">
                    <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-6">
                       <Sparkles size={24} />
                    </div>
                    <h3 className="font-bold text-xl mb-4 text-slate-900">Innovation</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Leveraging the latest in LLMs and AI to provide smart, actionable guidance for job seekers.
                    </p>
                  </div>
                  <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                       <Users size={24} />
                    </div>
                    <h3 className="font-bold text-xl mb-4 text-slate-900">User Success</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Your career growth and success in getting hired is our ultimate measure of impact.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-slate-50 border-y border-slate-100">
          <div className="container mx-auto px-4 text-center space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900">
              Join the future of job seeking
            </h2>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
              Ready to take the next step in your career? Create your free professional resume today.
            </p>
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 h-14 px-10 text-lg rounded-2xl shadow-xl shadow-blue-200 transition-all active:scale-95">
              <Link href="/auth/signup">Get Started Free</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

