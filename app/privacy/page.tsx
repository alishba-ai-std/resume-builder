import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Privacy Policy - ResumePro",
  description: "Read our privacy policy to understand how we handle your data.",
};

export default function Privacy() {
  return (
    <>
      <Header />
      <main className="bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-16">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Privacy Policy
              </h1>
              <p className="text-gray-600">Last updated: January 2025</p>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
                <p className="text-gray-600 leading-relaxed">
                  ResumePro ("Company", "we", "us", or "our") operates the
                  ResumePro website and application. This Privacy Policy
                  explains our practices regarding the collection, use, and
                  disclosure of information about you.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">
                  2. Information We Collect
                </h2>
                <p className="text-gray-600 mb-4">
                  We collect several types of information:
                </p>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex gap-3">
                    <span className="font-bold text-blue-600 flex-shrink-0">
                      •
                    </span>
                    <span>
                      <strong>Personal Information:</strong> Name, email, phone
                      number when you create an account
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-blue-600 flex-shrink-0">
                      •
                    </span>
                    <span>
                      <strong>Resume Data:</strong> Education, work experience,
                      skills, and other professional information you enter
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-blue-600 flex-shrink-0">
                      •
                    </span>
                    <span>
                      <strong>Usage Data:</strong> Pages visited, time spent,
                      features used, device information
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-blue-600 flex-shrink-0">
                      •
                    </span>
                    <span>
                      <strong>Cookies:</strong> We use cookies to improve your
                      experience
                    </span>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">
                  3. How We Use Your Information
                </h2>
                <p className="text-gray-600 mb-4">
                  We use the information we collect to:
                </p>
                <ul className="space-y-3 text-gray-600">
                  <li>• Provide, maintain, and improve our services</li>
                  <li>• Send technical notices and support messages</li>
                  <li>• Respond to your comments, questions, and requests</li>
                  <li>• Send marketing communications (with your consent)</li>
                  <li>• Monitor and analyze trends and usage</li>
                  <li>
                    • Detect, prevent, and address fraud and security issues
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">4. Data Security</h2>
                <p className="text-gray-600">
                  We implement appropriate technical and organizational measures
                  to protect your personal information against unauthorized
                  access, alteration, disclosure, or destruction. However, no
                  method of transmission over the internet is 100% secure.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">
                  5. Third-Party Services
                </h2>
                <p className="text-gray-600">
                  We may share your information with third-party service
                  providers who perform services on our behalf, including
                  payment processors and cloud storage providers. These services
                  are bound by confidentiality agreements.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">6. Your Rights</h2>
                <p className="text-gray-600 mb-4">You have the right to:</p>
                <ul className="space-y-3 text-gray-600">
                  <li>• Access your personal information</li>
                  <li>• Request correction of inaccurate data</li>
                  <li>• Request deletion of your data</li>
                  <li>• Opt-out of marketing communications</li>
                  <li>• Request a copy of your data</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">7. Contact Us</h2>
                <p className="text-gray-600">
                  If you have questions about this Privacy Policy, please
                  contact us at privacy@resumepro.com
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
