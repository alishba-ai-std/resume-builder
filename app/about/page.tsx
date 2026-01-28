import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "About ResumePro - AI Resume Builder",
  description:
    "Learn about ResumePro, the AI-powered resume builder helping professionals land their dream jobs.",
};

export default function About() {
  return (
    <>
      <Header />
      <main className="bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-16">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                About ResumePro
              </h1>
              <p className="text-xl text-gray-600">
                Empowering professionals to create winning resumes with AI
                technology. 100% free. Always.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  ResumePro was created with a simple mission: to democratize
                  professional resume building. We believe that everyone
                  deserves access to world-class resume tools, regardless of
                  their background or budget. That's why everything we build is
                  100% free, forever.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">Why We Started</h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-4">
                  Traditional resume building was outdated, expensive, and
                  gatekept. Job seekers struggled with:
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 font-bold">•</span>
                    <span>Generic templates that don't stand out</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 font-bold">•</span>
                    <span>ATS systems rejecting qualified candidates</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 font-bold">•</span>
                    <span>
                      No guidance on what to write or how to present skills
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 font-bold">•</span>
                    <span>Expensive services with hidden costs</span>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">Our Solution</h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  ResumePro combines cutting-edge AI technology with
                  professional design to create the ultimate, free resume
                  building platform. Our AI analyzes industry best practices and
                  helps you craft content that resonates with recruiters and
                  passes ATS screening. And you never pay a dime.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">Our Values</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                    <h3 className="font-bold text-lg mb-2">Accessibility</h3>
                    <p className="text-gray-600">
                      Free tools for everyone to build professional resumes
                    </p>
                  </div>
                  <div className="bg-emerald-50 p-6 rounded-lg border border-emerald-200">
                    <h3 className="font-bold text-lg mb-2">Innovation</h3>
                    <p className="text-gray-600">
                      Leveraging AI to provide smart, actionable guidance
                    </p>
                  </div>
                  <div className="bg-teal-50 p-6 rounded-lg border border-teal-200">
                    <h3 className="font-bold text-lg mb-2">User Success</h3>
                    <p className="text-gray-600">
                      Your career growth is our ultimate measure of success
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Start Building Your Resume Today
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Join thousands of professionals who've successfully landed their
              dream jobs
            </p>
            <Button asChild size="lg">
              <Link href="/auth/signup">Get Started Free</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
