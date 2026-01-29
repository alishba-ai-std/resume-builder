"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { logout } from "@/lib/auth";
import { collection, query, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Resume } from "@/types";
import { PlusCircle, FileText, Trash2, Edit, AlertCircle } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      const timer = setTimeout(() => fetchResumes(), 200);
      return () => clearTimeout(timer);
    }
  }, [user]);

  const fetchResumes = async (retryCount = 0) => {
    if (!user) return;

    try {
      setError(null);
      const resumesRef = collection(db, "users", user.uid, "resumes");
      const q = query(resumesRef);

      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Request timeout")), 10000),
      );

      const querySnapshot = await Promise.race([
        getDocs(q),
        timeoutPromise as any,
      ]);

      const resumesData = (querySnapshot as any).docs.map((doc: any) => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate(),
        updatedAt: doc.data().updatedAt?.toDate(),
      })) as Resume[];

      setResumes(resumesData);
      setLoading(false);
    } catch (error: any) {
      console.error("Error fetching resumes:", error);
      const isNetworkError =
        error?.message?.includes("offline") ||
        error?.message?.includes("timeout") ||
        error?.message?.includes("Failed to get document") ||
        error?.code === "unavailable";

      if (isNetworkError && retryCount < 3) {
        const delay = 500 * Math.pow(2, retryCount);
        setTimeout(() => fetchResumes(retryCount + 1), delay);
        return;
      }

      setError(isNetworkError ? "Connection issue - Please check your internet." : "Failed to load resumes.");
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  const handleDelete = async (resumeId: string) => {
    if (!user) return;
    if (confirm("Are you sure you want to delete this resume?")) {
      try {
        await deleteDoc(doc(db, "users", user.uid, "resumes", resumeId));
        setResumes(resumes.filter((r) => r.id !== resumeId));
      } catch (error) {
        console.error("Error deleting resume:", error);
      }
    }
  };

  return (
    <ProtectedRoute requireRole="user">
      <div className="min-h-screen bg-slate-50">
        <Header />
        
        <main className="container mx-auto px-4 pt-32 pb-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Welcome back, {user?.email?.split('@')[0]}</h1>
              <p className="text-slate-600 mt-2">Manage your professional resumes and track your applications.</p>
            </div>
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200">
              <Link href="/resume-builder" className="flex items-center gap-2">
                <PlusCircle size={20} />
                Create New Resume
              </Link>
            </Button>
          </div>

          {error && (
            <div className="mb-8 p-4 bg-red-50 border border-red-100 rounded-xl text-red-700 flex items-center gap-3">
              <AlertCircle size={20} />
              {error}
            </div>
          )}

          {loading ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
              <p className="text-slate-500 font-medium">Loading your resumes...</p>
            </div>
          ) : resumes.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center max-w-2xl mx-auto shadow-sm">
              <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <FileText size={40} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">No resumes yet</h3>
              <p className="text-slate-600 mb-8 max-w-sm mx-auto">
                Create your first professional resume today and start applying for your dream job.
              </p>
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                <Link href="/resume-builder">
                  <PlusCircle className="mr-2 h-5 w-5" />
                  Build My First Resume
                </Link>
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {resumes.map((resume) => (
                <div
                  key={resume.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-blue-200 transition-all group"
                >
                  <div className="aspect-[3/4] bg-slate-100 relative overflow-hidden flex items-center justify-center border-b border-slate-100">
                    <FileText size={64} className="text-slate-300 group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/5 transition-colors" />
                    <div className="absolute top-4 right-4">
                       <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-600 shadow-sm">
                         {resume.updatedAt ? `Updated ${new Date(resume.updatedAt).toLocaleDateString()}` : 'Draft'}
                       </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-4 truncate">{resume.title}</h3>
                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 border-slate-200 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200"
                        asChild
                      >
                        <Link href={`/resume-builder?id=${resume.id}`}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-slate-400 hover:text-red-600 hover:bg-red-50"
                        onClick={() => handleDelete(resume.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Add New Quick Card */}
              <Link 
                href="/resume-builder"
                className="border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center p-8 gap-4 hover:border-blue-300 hover:bg-blue-50/50 transition-all group"
              >
                <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-600 flex items-center justify-center transition-colors">
                  <PlusCircle size={24} />
                </div>
                <div className="text-center">
                  <span className="block font-bold text-slate-900">New Resume</span>
                  <span className="text-sm text-slate-500">Create from template</span>
                </div>
              </Link>
            </div>
          )}
        </main>
        
        <Footer />
      </div>
    </ProtectedRoute>
  );
}

