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
import { PlusCircle, FileText, Trash2, Edit, Download } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      // Network should already be enabled from firebase.ts
      // Add a small delay to ensure Firestore connection is established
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

      // Use Promise.race to add a timeout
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

      // Determine error type
      const isNetworkError =
        error?.message?.includes("offline") ||
        error?.message?.includes("timeout") ||
        error?.message?.includes("Failed to get document") ||
        error?.code === "unavailable";

      // Retry with exponential backoff for network errors
      if (isNetworkError && retryCount < 3) {
        const delay = 500 * Math.pow(2, retryCount); // 500ms, 1s, 2s
        console.log(
          `Network error detected. Retrying in ${delay}ms (attempt ${retryCount + 1}/3)...`,
        );
        setTimeout(() => fetchResumes(retryCount + 1), delay);
        return;
      }

      // Set user-friendly error message
      if (isNetworkError) {
        setError(
          "Connection issue - Please check your internet and refresh the page.",
        );
      } else {
        setError("Failed to load resumes. Please refresh the page.");
      }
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
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <nav className="bg-white shadow-sm">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-indigo-600">
              AI Resume Builder
            </h1>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">{user?.email}</span>
              <Button variant="outline" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        </nav>

        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold">My Resumes</h2>
              <p className="text-gray-600 mt-1">
                Create and manage your resumes
              </p>
            </div>
            <Button asChild size="lg">
              <Link href="/resume-builder">
                <PlusCircle className="mr-2 h-5 w-5" />
                Create New Resume
              </Link>
            </Button>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
              {error}
            </div>
          )}

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : resumes.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent className="flex flex-col items-center gap-4">
                <FileText className="h-16 w-16 text-gray-400" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">No resumes yet</h3>
                  <p className="text-gray-600 mb-4">
                    Create your first resume to get started
                  </p>
                  <Button asChild>
                    <Link href="/resume-builder">
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Create Resume
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resumes.map((resume) => (
                <Card
                  key={resume.id}
                  className="hover:shadow-lg transition-shadow"
                >
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      {resume.title}
                    </CardTitle>
                    <CardDescription>
                      Updated {resume.updatedAt?.toLocaleDateString()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        asChild
                      >
                        <Link href={`/resume-builder?id=${resume.id}`}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </Link>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(resume.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
