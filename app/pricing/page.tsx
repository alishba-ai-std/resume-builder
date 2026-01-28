import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle, Sparkles, Heart } from "lucide-react";

export const metadata = {
  title: "Pricing - ResumePro",
  description:
    "100% Free resume builder. No credit card required, no hidden fees, no limits.",
};

export default function Pricing() {
  return (
    <>
      <Header />
      <main className="bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full mb-6">
                <Sparkles size={18} />
                <span className="font-semibold">100% Free Forever</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Completely Free, Forever
              </h1>
              <p className="text-xl text-gray-600">
                Professional AI-powered resume builder with zero cost. No credit
                card, no hidden fees, no paid upgrades ever. Everything is
                included.
              </p>
            </div>
          </div>
        </section>

        {/* Single Plan Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="bg-white border-2 border-green-200 rounded-2xl p-12 shadow-lg">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full mb-6">
                    <Heart size={20} className="fill-green-600" />
                    <span className="font-bold">
                      Always Free • Always Yours
                    </span>
                  </div>

                  <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
                    The Complete Plan
                  </h2>

                  <div className="mb-8">
                    <span className="text-7xl font-bold text-green-600">
                      $0
                    </span>
                    <p className="text-gray-600 text-lg mt-3">
                      Forever, period. No payment methods needed.
                    </p>
                  </div>
                </div>

                <Button
                  asChild
                  size="lg"
                  className="w-full mb-12 bg-green-600 hover:bg-green-700 text-white h-12 text-base"
                >
                  <Link href="/auth/signup">Get Started Free</Link>
                </Button>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 mb-6">
                      Resume Building
                    </h3>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <CheckCircle
                          className="text-green-600 flex-shrink-0 mt-1"
                          size={24}
                        />
                        <span className="text-gray-700">Unlimited resumes</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle
                          className="text-green-600 flex-shrink-0 mt-1"
                          size={24}
                        />
                        <span className="text-gray-700">
                          5+ professional templates
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle
                          className="text-green-600 flex-shrink-0 mt-1"
                          size={24}
                        />
                        <span className="text-gray-700">Real-time preview</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle
                          className="text-green-600 flex-shrink-0 mt-1"
                          size={24}
                        />
                        <span className="text-gray-700">Unlimited edits</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-lg text-gray-900 mb-6">
                      Advanced Features
                    </h3>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <CheckCircle
                          className="text-green-600 flex-shrink-0 mt-1"
                          size={24}
                        />
                        <span className="text-gray-700">
                          AI content enhancement
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle
                          className="text-green-600 flex-shrink-0 mt-1"
                          size={24}
                        />
                        <span className="text-gray-700">ATS optimization</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle
                          className="text-green-600 flex-shrink-0 mt-1"
                          size={24}
                        />
                        <span className="text-gray-700">
                          PDF & multiple formats
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle
                          className="text-green-600 flex-shrink-0 mt-1"
                          size={24}
                        />
                        <span className="text-gray-700">
                          Cover letter builder
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-200">
                  <p className="text-center text-gray-600 text-sm">
                    <span className="font-semibold text-gray-900">
                      No subscription. No trial. No catch.
                    </span>{" "}
                    Everything is included in one plan, forever free.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Free Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                Why Everything is Free
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart size={32} className="text-green-600" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">Mission-Driven</h3>
                  <p className="text-gray-600">
                    We believe career tools should be accessible to everyone,
                    regardless of budget.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Sparkles size={32} className="text-green-600" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">No Hidden Costs</h3>
                  <p className="text-gray-600">
                    No premium upgrades, no paywalls, no "free trial" traps.
                    Ever.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-green-600" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">Always Evolving</h3>
                  <p className="text-gray-600">
                    We continuously add new features and improvements at no
                    additional cost.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              Common Questions
            </h2>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-lg mb-3 text-gray-900">
                  Why is this completely free?
                </h3>
                <p className="text-gray-600">
                  We're built on a mission to help job seekers succeed. We
                  believe career tools should be accessible to everyone. We
                  reinvest in the product and community, not in marketing or
                  paywalls.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-lg mb-3 text-gray-900">
                  Are there any hidden fees?
                </h3>
                <p className="text-gray-600">
                  No. There are zero hidden fees, no subscription charges, and
                  no upsells. Everything is free, forever. We won't ask for your
                  credit card or try to convert you to a paid plan.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-lg mb-3 text-gray-900">
                  Can I use all features?
                </h3>
                <p className="text-gray-600">
                  Yes! Every feature is available to everyone at no cost. No
                  artificial limitations, no "starter" vs "pro" features. Build
                  unlimited resumes, use AI enhancement, and export in any
                  format.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-lg mb-3 text-gray-900">
                  Is my data private and secure?
                </h3>
                <p className="text-gray-600">
                  Yes, absolutely. Your resume data is encrypted and stored
                  securely in our database. We never sell your information, and
                  you can delete your account anytime. Read our privacy policy
                  for details.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-lg mb-3 text-gray-900">
                  Can I trust this?
                </h3>
                <p className="text-gray-600">
                  We're transparent about our business model and mission. We
                  have thousands of happy users, and we're committed to never
                  charging for the service. If circumstances ever changed, we'd
                  give users significant notice and options.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-lg mb-3 text-gray-900">
                  Do you offer support?
                </h3>
                <p className="text-gray-600">
                  Yes! Email support is completely free. We respond to questions
                  and feature requests from our free users. Check our contact
                  page to reach out.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-600">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Build Your Perfect Resume?
            </h2>
            <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
              Get started today with unlimited resumes, AI enhancement, and
              professional templates. Everything free, forever.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-white text-green-600 hover:bg-gray-100 h-12 text-base"
            >
              <Link href="/auth/signup">Create Your Resume Now</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
