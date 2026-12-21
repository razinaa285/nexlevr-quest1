
export default function Home() {
  return (
    <main className="min-h-screen bg-[#080b12] text-white">

      {/* Navigation Bar */}
      <nav className="flex items-center justify-between px-6 py-6 md:px-16">

        <h1 className="text-2xl font-bold tracking-tight">
          nexlevr<span className="text-blue-400">.</span>
        </h1>

        <div className="hidden gap-8 text-sm text-gray-300 md:flex">
          <a href="#products" className="hover:text-blue-400">Products</a>
          <a href="#brands" className="hover:text-blue-400">Brands</a>
          <a href="#learning" className="hover:text-blue-400">Learning</a>
        </div>

        <a
          href="mailto:nexlevr@gmail.com"
          className="rounded-full border border-gray-600 px-5 py-2 text-sm hover:bg-white hover:text-black transition"
        >
          Let's talk ↗
        </a>

      </nav>

      {/* Hero Section */}
      <section className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden px-6 text-center">

        {/* Background Glow */}
        <div className="absolute left-1/2 top-1/2 -z-0 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/20 blur-[120px]" />

        {/* Small Label */}
        <div className="relative mb-8 rounded-full border border-blue-400/30 bg-blue-400/10 px-5 py-2 text-sm text-blue-300">
          ✦ Products · Brands · Learning
        </div>

        {/* Main Heading */}
        <h1 className="relative max-w-5xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl">
          We turn AI into
          <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            business advantage.
          </span>
        </h1>

        {/* Description */}
        <p className="relative mt-8 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
          We build intelligent products, automate complex operations,
          and engineer AI-powered systems that help ambitious businesses
          unlock efficiency, accelerate growth, and stay ahead.
        </p>

        {/* Buttons */}
        <div className="relative mt-10 flex flex-col gap-4 sm:flex-row">

          <a
            href="mailto:nexlevr@gmail.com"
            className="rounded-full bg-blue-500 px-8 py-4 font-semibold text-white transition hover:bg-blue-600"
          >
            Start a project ↗
          </a>

          <a
            href="#products"
            className="rounded-full border border-gray-600 px-8 py-4 font-semibold transition hover:bg-white hover:text-black"
          >
            Explore what we do
          </a>

        </div>

        {/* Availability */}
        <p className="relative mt-16 text-sm text-gray-500">
          ● Remote-first · Worldwide
        </p>

      </section>

      {/* Bottom Section */}
      <section
        id="products"
        className="border-t border-white/10 px-6 py-12 text-center"
      >
        <p className="text-sm tracking-[0.3em] text-gray-500">
          WHAT WE DO
        </p>

        <h2 className="mt-4 text-3xl font-semibold">
          Four practices. One studio.
        </h2>
      </section>

    </main>
  );
}
