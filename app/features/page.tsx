import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Zap,
  BarChart3,
  Users,
  Lock,
  Smartphone,
  Download,
} from "lucide-react";

export const metadata = {
  title: "Features - ResumePro",
  description: "Discover all the powerful features of ResumePro. 100% free.",
};

export default function Features() {
  const features = [
    {
      icon: <Zap className="text-green-600" size={32} />,
      title: "AI-Powered Content",
      description:
        "Get intelligent suggestions to improve your resume content and make it more impactful",
    },
    {
      icon: <BarChart3 className="text-emerald-600" size={32} />,
      title: "ATS Optimization",
      description:
        "Resumes are optimized to pass Applicant Tracking Systems and reach human recruiters",
    },
    {
      icon: <Users className="text-teal-600" size={32} />,
      title: "Professional Templates",
      description:
        "Choose from multiple beautifully designed templates for any industry or role",
    },
    {
      icon: <Lock className="text-cyan-600" size={32} />,
      title: "Secure & Private",
      description:
        "Your data is encrypted and never shared with third parties without consent",
    },
    {
      icon: <Smartphone className="text-green-600" size={32} />,
      title: "Mobile Friendly",
      description:
        "Build and edit your resume on any device, anywhere, anytime",
    },
    {
      icon: <Download className="text-emerald-600" size={32} />,
      title: "Multiple Formats",
      description:
        "Download your resume as PDF or share via link for easy application",
    },
  ];

  return (
    <>
      <Header />
      <main className="bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-16">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-block bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-semibold mb-4">
                100% Free • All Features Included
              </span>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Powerful Features
              </h1>
              <p className="text-xl text-gray-600">
                Everything you need to create a winning resume. No limitations.
                No paid upgrades. Free forever.
              </p>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white p-8 rounded-lg border border-gray-200 hover:shadow-lg transition"
                >
                  <div className="mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Features */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl font-bold mb-12 text-center">
              Why Choose ResumePro?
            </h2>

            <div className="space-y-8">
              <div className="bg-white p-8 rounded-lg">
                <h3 className="text-2xl font-bold mb-4">Smart AI Assistant</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our AI analyzes your resume and provides intelligent
                  suggestions to enhance your content. Get recommendations on
                  how to better showcase your achievements, skills, and
                  experience to catch recruiters' attention.
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg">
                <h3 className="text-2xl font-bold mb-4">Proven ATS Success</h3>
                <p className="text-gray-600 leading-relaxed">
                  ResumePro resumes are designed and tested to pass Applicant
                  Tracking Systems. With 85% of resumes being filtered by ATS
                  before humans see them, our optimization gives you a
                  significant advantage.
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg">
                <h3 className="text-2xl font-bold mb-4">Real-time Preview</h3>
                <p className="text-gray-600 leading-relaxed">
                  See exactly how your resume will look as you build it. Make
                  adjustments instantly and preview changes in real-time. No
                  surprises when you download your final document.
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg">
                <h3 className="text-2xl font-bold mb-4">Unlimited Edits</h3>
                <p className="text-gray-600 leading-relaxed">
                  Update your resume whenever you want. Add new skills, change
                  your objective, or tailor your experience for different job
                  applications. All your versions are saved securely.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
