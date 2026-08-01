export default function BlogPage() {
  return (
    <main className="container mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <span className="inline-flex rounded-full bg-emerald-100 px-4 py-1 text-sm font-semibold text-emerald-700">
          Our Blog
        </span>

        <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
          Insights, Ideas & Technology Updates
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          Explore our latest articles, development tips, industry trends,
          software engineering best practices, and technology insights to help
          businesses build better digital products.
        </p>
      </div>

      <div className="mt-20 rounded-3xl border border-slate-200 bg-slate-50 p-12 text-center">
        <h2 className="text-2xl font-bold text-slate-900">
          Blog Posts Coming Soon
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-slate-600">
          We're currently preparing high-quality articles on web development,
          mobile applications, cloud computing, DevOps, UI/UX design, AI, and
          modern software engineering.
        </p>
      </div>
    </main>
  );
}