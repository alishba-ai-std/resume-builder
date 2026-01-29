"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signUp } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ArrowLeft, Sparkles, Check } from "lucide-react";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      await signUp(email, password, "user");
      await new Promise((resolve) => setTimeout(resolve, 500));
      router.push("/dashboard");
    } catch (err: any) {
      console.error("Signup error:", err);
      let errorMessage = "Failed to create account. Please try again.";

      if (err.code === 'auth/email-already-in-use') {
        errorMessage = "An account with this email already exists.";
      } else if (err.code === 'auth/invalid-email') {
        errorMessage = "Please enter a valid email address.";
      } else if (err.code === 'auth/weak-password') {
        errorMessage = "Password should be at least 6 characters.";
      } else if (err.message) {
        errorMessage = err.message;
      }

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row p-4 md:p-0">
      {/* Left Side - Marketing/Benefits */}
      <div className="hidden md:flex md:w-1/2 lg:w-2/5 bg-slate-900 p-12 text-white flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600/10 mix-blend-overlay" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl -mr-32 -mt-32" />
        
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
              <span className="text-white font-bold text-xl">R</span>
            </div>
            <span className="text-2xl font-bold">ResumeX</span>
          </Link>
        </div>

        <div className="relative z-10 space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
              Build your professional resume in minutes.
            </h2>
            <p className="text-slate-400 text-lg">
              Unlock powerful AI features and beautiful templates designed to help you get hired.
            </p>
          </div>

          <div className="space-y-6">
            {[
              "100% Free - No credit card required",
              "AI-powered content optimization",
              "Recruiter-approved ATS templates",
              "Unlimited downloads as PDF"
            ].map((benefit, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-6 h-6 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center flex-shrink-0">
                  <Check size={14} />
                </div>
                <span className="text-slate-300 font-medium">{benefit}</span>
              </div>
            ))}
          </div>

          <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 border border-slate-700">
            <p className="text-slate-400 italic mb-4">
              "This builder changed my job search game. I was getting few calls, but after using ResumeX, 
              the interviews started rolling in!"
            </p>
            <div className="flex items-center gap-3">
              <img src="https://i.pravatar.cc/150?u=sarah" alt="User" className="w-10 h-10 rounded-full" />
              <div>
                <div className="font-bold text-white">Sarah Johnson</div>
                <div className="text-sm text-slate-500">Software Engineer</div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-slate-500 text-sm">
          © {new Date().getFullYear()} ResumeX Inc. All rights reserved.
        </div>
      </div>

      {/* Right Side - Signup Form */}
      <div className="w-full md:w-1/2 lg:w-3/5 bg-slate-50 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="md:hidden flex justify-center mb-8">
             <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                <span className="text-white font-bold text-xl">R</span>
              </div>
              <span className="text-2xl font-bold text-slate-900">ResumeX</span>
            </Link>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-slate-900">Create your account</h1>
            <p className="text-slate-500">Join 10,000+ job seekers today</p>
          </div>

          <Card className="border-slate-200 shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden">
            <CardContent className="pt-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <Alert variant="destructive" className="rounded-xl border-red-100 bg-red-50 text-red-800">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-bold text-slate-700">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="rounded-xl border-slate-200 focus:ring-blue-600 transition"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-bold text-slate-700">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="rounded-xl border-slate-200 focus:ring-blue-600 transition"
                    required
                  />
                  <p className="text-[10px] text-slate-400">Must be at least 6 characters long.</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-sm font-bold text-slate-700">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="rounded-xl border-slate-200 focus:ring-blue-600 transition"
                    required
                  />
                </div>

                <div className="pt-2">
                  <Button type="submit" className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all font-bold" disabled={loading}>
                    {loading ? "Creating account..." : "Sign Up"}
                  </Button>
                </div>
              </form>
            </CardContent>
            <CardFooter className="flex flex-col gap-4 pb-8 pt-2">
              <div className="relative w-full">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-slate-100" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-slate-400">Already a member?</span>
                </div>
              </div>
              <Button variant="outline" asChild className="w-full h-12 rounded-xl border-slate-200 font-bold hover:bg-slate-50 transition-all">
                <Link href="/auth/login">Sign In</Link>
              </Button>
            </CardFooter>
          </Card>
          
          <p className="text-[10px] text-center text-slate-400 px-6">
            By signing up, you agree to our <Link href="#" className="underline">Terms of Service</Link> and <Link href="#" className="underline">Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
