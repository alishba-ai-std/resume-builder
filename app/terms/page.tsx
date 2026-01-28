import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Terms of Service - ResumePro",
  description: "Read our terms of service for using ResumePro.",
};

export default function Terms() {
  return (
    <>
      <Header />
      <main className="bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-16">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Terms of Service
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
                <h2 className="text-2xl font-bold mb-4">
                  1. Agreement to Terms
                </h2>
                <p className="text-gray-600">
                  By accessing and using ResumePro, you accept and agree to be
                  bound by the terms and provision of this agreement. If you do
                  not agree to abide by the above, please do not use this
                  service.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">2. Use License</h2>
                <p className="text-gray-600 mb-4">
                  Permission is granted to temporarily download one copy of the
                  materials (information or software) from ResumePro for
                  personal, non-commercial transitory viewing only. This is the
                  grant of a license, not a transfer of title, and under this
                  license you may not:
                </p>
                <ul className="space-y-3 text-gray-600">
                  <li>• Modify or copy the materials</li>
                  <li>
                    • Use the materials for any commercial purpose or for any
                    public display
                  </li>
                  <li>
                    • Attempt to decompile or reverse engineer any software
                    contained on ResumePro
                  </li>
                  <li>
                    • Remove any copyright or other proprietary notations from
                    the materials
                  </li>
                  <li>
                    • Transfer the materials to another person or "mirror" the
                    materials on any other server
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">3. Disclaimer</h2>
                <p className="text-gray-600">
                  The materials on ResumePro are provided on an 'as is' basis.
                  ResumePro makes no warranties, expressed or implied, and
                  hereby disclaims and negates all other warranties including,
                  without limitation, implied warranties or conditions of
                  merchantability, fitness for a particular purpose, or
                  non-infringement of intellectual property or other violation
                  of rights.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">4. Limitations</h2>
                <p className="text-gray-600">
                  In no event shall ResumePro or its suppliers be liable for any
                  damages (including, without limitation, damages for loss of
                  data or profit, or due to business interruption) arising out
                  of the use or inability to use the materials on ResumePro.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">
                  5. Accuracy of Materials
                </h2>
                <p className="text-gray-600">
                  The materials appearing on ResumePro could include technical,
                  typographical, or photographic errors. ResumePro does not
                  warrant that any of the materials on its website are accurate,
                  complete, or current.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">6. Links</h2>
                <p className="text-gray-600">
                  ResumePro has not reviewed all of the sites linked to its
                  website and is not responsible for the contents of any such
                  linked site. The inclusion of any link does not imply
                  endorsement by ResumePro of the site. Use of any such linked
                  website is at the user's own risk.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">7. Modifications</h2>
                <p className="text-gray-600">
                  ResumePro may revise these terms of service for its website at
                  any time without notice. By using this website, you are
                  agreeing to be bound by the then current version of these
                  terms of service.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">8. Governing Law</h2>
                <p className="text-gray-600">
                  These terms and conditions are governed by and construed in
                  accordance with the laws of the United States, and you
                  irrevocably submit to the exclusive jurisdiction of the courts
                  located in California.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">
                  9. Contact Information
                </h2>
                <p className="text-gray-600">
                  If you have any questions about these Terms of Service, please
                  contact us at legal@resumepro.com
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
