import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowRight, Calendar, User } from "lucide-react";

export const metadata = {
  title: "Blog - ResumePro",
  description:
    "Career tips, resume guides, and job search strategies from ResumePro.",
};

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "7 Resume Mistakes That Cost You the Interview",
      excerpt:
        "Learn the most common resume mistakes that get your application rejected before a human ever sees it.",
      date: "January 24, 2025",
      author: "Sarah Chen",
      category: "Resume Tips",
      slug: "resume-mistakes",
      image: "📋",
    },
    {
      id: 2,
      title: "How to Optimize Your Resume for ATS Systems",
      excerpt:
        "Discover the secrets to beating applicant tracking systems and getting your resume in front of recruiters.",
      date: "January 18, 2025",
      author: "Marcus Rodriguez",
      category: "ATS Tips",
      slug: "ats-optimization",
      image: "🤖",
    },
    {
      id: 3,
      title: "Action Verbs That Make Your Resume Stand Out",
      excerpt:
        "Replace weak verbs with powerful action words that demonstrate your impact and achievements.",
      date: "January 12, 2025",
      author: "Emma Thompson",
      category: "Resume Writing",
      slug: "action-verbs",
      image: "⚡",
    },
    {
      id: 4,
      title: "The Best Resume Format for 2025",
      excerpt:
        "Explore modern resume formats that balance style and functionality for maximum impact.",
      date: "January 5, 2025",
      author: "David Park",
      category: "Resume Format",
      slug: "best-resume-format",
      image: "📐",
    },
    {
      id: 5,
      title: "Tailoring Your Resume for Different Industries",
      excerpt:
        "Learn how to customize your resume for tech, finance, healthcare, and other major industries.",
      date: "December 28, 2024",
      author: "Lisa Johnson",
      category: "Resume Tips",
      slug: "industry-tailoring",
      image: "🎯",
    },
    {
      id: 6,
      title: "Keywords That Get You Hired",
      excerpt:
        "Master the art of including relevant keywords in your resume to improve visibility.",
      date: "December 21, 2024",
      author: "James Wilson",
      category: "Career Tips",
      slug: "resume-keywords",
      image: "🔑",
    },
  ];

  return (
    <>
      <Header />
      <main className="bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-16">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog</h1>
              <p className="text-xl text-gray-600">
                Resume tips, career advice, and job search strategies
              </p>
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {blogPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition"
                >
                  {/* Placeholder Image */}
                  <div className="bg-gradient-to-br from-blue-100 to-indigo-100 h-48 flex items-center justify-center text-6xl">
                    {post.image}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Category */}
                    <div className="mb-3">
                      <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                        {post.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="text-xl font-bold mb-3 line-clamp-2">
                      {post.title}
                    </h2>

                    {/* Excerpt */}
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>

                    {/* Meta Information */}
                    <div className="space-y-2 text-sm text-gray-500 mb-4 border-t pt-4">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        {post.date}
                      </div>
                      <div className="flex items-center gap-2">
                        <User size={16} />
                        {post.author}
                      </div>
                    </div>

                    {/* Read More Link */}
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold group"
                    >
                      Read More
                      <ArrowRight
                        size={16}
                        className="group-hover:translate-x-1 transition"
                      />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 max-w-2xl">
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <h2 className="text-3xl font-bold mb-4">
                Subscribe to Our Newsletter
              </h2>
              <p className="text-gray-600 mb-6">
                Get weekly tips and strategies to improve your resume and land
                your dream job.
              </p>
              <form className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition"
                >
                  Subscribe
                </button>
              </form>
              <p className="text-xs text-gray-500 mt-4">
                We respect your privacy. No spam, ever.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
