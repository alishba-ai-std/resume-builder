"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, lazy, Suspense } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CheckCircle, Zap, BarChart3, Users } from "lucide-react";

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push("/dashboard");
    }
  }, [user, loading, router]);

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
      <main className="bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col items-center text-center space-y-8 max-w-3xl mx-auto">
              <div className="space-y-4">
                <span className="inline-block bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-semibold">
                  ✨ 100% Free AI Resume Builder
                </span>
                <h1 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Land Your Dream Job
                </h1>
                <p className="text-lg md:text-xl text-gray-600 max-w-2xl">
                  Create professional, ATS-friendly resumes with AI assistance.
                  Stand out from thousands of applicants and get noticed by
                  recruiters. Completely free, forever.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Button
                  asChild
                  size="lg"
                  className="text-lg px-8 py-6 bg-green-600 hover:bg-green-700"
                >
                  <Link href="/auth/signup">Get Started Free</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-6"
                >
                  <Link href="/auth/login">Sign In</Link>
                </Button>
              </div>

              <p className="text-sm text-gray-600 font-semibold">
                ✓ No credit card • No trial • No paid upgrades • 100% Free
              </p>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Everything You Need to Succeed
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Powerful tools designed to help you create resumes that get
                noticed. All features included. All free.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Feature 1 */}
              <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg transition">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="text-green-600" size={24} />
                </div>
                <h3 className="text-lg font-semibold mb-2">AI Enhancement</h3>
                <p className="text-gray-600 text-sm">
                  Get AI-powered suggestions to improve your resume content and
                  impact
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg transition">
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="text-emerald-600" size={24} />
                </div>
                <h3 className="text-lg font-semibold mb-2">ATS Optimized</h3>
                <p className="text-gray-600 text-sm">
                  Resumes formatted to pass Applicant Tracking Systems with
                  flying colors
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg transition">
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                  <Users className="text-teal-600" size={24} />
                </div>
                <h3 className="text-lg font-semibold mb-2">
                  Professional Templates
                </h3>
                <p className="text-gray-600 text-sm">
                  Choose from multiple beautifully designed templates for any
                  industry
                </p>
              </div>

              {/* Feature 4 */}
              <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg transition">
                <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-4">
                  <CheckCircle className="text-cyan-600" size={24} />
                </div>
                <h3 className="text-lg font-semibold mb-2">
                  Easy Customization
                </h3>
                <p className="text-gray-600 text-sm">
                  Customize fonts, colors, and layout to match your personal
                  brand
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-16 md:py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                How It Works
              </h2>
              <p className="text-lg text-gray-600">
                Create a professional resume in just a few simple steps
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  step: "1",
                  title: "Sign Up",
                  desc: "Create your free account in seconds",
                },
                {
                  step: "2",
                  title: "Fill Details",
                  desc: "Enter your education, experience, and skills",
                },
                {
                  step: "3",
                  title: "AI Enhance",
                  desc: "Let AI improve your content with powerful suggestions",
                },
                {
                  step: "4",
                  title: "Download",
                  desc: "Download your resume as PDF and apply",
                },
              ].map((item) => (
                <div key={item.step} className="relative">
                  <div className="bg-white p-6 rounded-lg border border-gray-200 text-center h-full">
                    <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                      {item.step}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                  {/* Arrow */}
                  {parseInt(item.step) < 4 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-gray-400">
                      →
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-16 md:py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">
                  10K+
                </div>
                <p className="text-gray-600">Resumes Created</p>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-emerald-600 mb-2">
                  85%
                </div>
                <p className="text-gray-600">Success Rate</p>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-teal-600 mb-2">
                  4.9/5
                </div>
                <p className="text-gray-600">User Rating</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-20 bg-gradient-to-r from-green-600 to-emerald-600">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Build Your Perfect Resume?
            </h2>
            <p className="text-lg text-green-100 mb-8 max-w-2xl mx-auto">
              Join thousands of professionals who've landed their dream jobs.
              100% free, forever. No credit card needed.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-white text-green-600 hover:bg-gray-100 text-lg px-8 py-6"
            >
              <Link href="/auth/signup">Get Started Free</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
