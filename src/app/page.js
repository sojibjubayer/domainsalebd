import Link from "next/link";
import {
  FiSearch,
  FiShield,
  FiZap,
  FiArrowRight,
  FiCheckCircle,
  FiGlobe,
  FiTag,
  FiTrendingUp,
} from "react-icons/fi";

const featuredDomains = [
  {
    name: "digitalbd.com",
    price: "৳85,000",
    category: "Technology",
  },
  {
    name: "shopbd.com",
    price: "৳120,000",
    category: "Ecommerce",
  },
  {
    name: "travelbangla.com",
    price: "৳65,000",
    category: "Travel",
  },
  {
    name: "propertybd.com",
    price: "৳150,000",
    category: "Real Estate",
  },
  {
    name: "foodbd.com",
    price: "৳95,000",
    category: "Food",
  },
  {
    name: "startupbd.com",
    price: "৳110,000",
    category: "Business",
  },
];

const categories = [
  "Business",
  "Technology",
  "Ecommerce",
  "Real Estate",
  "Travel",
  "Education",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Navbar */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-white">
              <FiGlobe className="text-xl" />
            </div>

            <div>
              <p className="text-lg font-bold leading-none">
                DomainSaleBD
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Buy & Sell Premium Domains
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <Link href="#domains" className="hover:text-slate-950">
              Domains
            </Link>

            <Link href="#categories" className="hover:text-slate-950">
              Categories
            </Link>

            <Link href="#how-it-works" className="hover:text-slate-950">
              How It Works
            </Link>

            <Link href="/contact" className="hover:text-slate-950">
              Contact
            </Link>
          </nav>

          <Link
            href="/sell-domain"
            className="rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Sell Your Domain
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-b from-slate-50 to-white">
        <div className="absolute left-1/2 top-0 h-125 w-225 -translate-x-1/2 rounded-full bg-blue-100/50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 text-center md:px-6 md:py-28">
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
            <FiTrendingUp />
            Bangladesh&apos;s Domain Marketplace
          </div>

          <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-slate-950 md:text-6xl">
            Find the Perfect Domain for Your Next Big Idea
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
            Discover premium domains for businesses, startups and digital
            brands. Buy safely or list your own domain for sale.
          </p>

          {/* Search */}
          <div className="mx-auto mt-9 flex max-w-2xl items-center rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-200/50">
            <div className="flex flex-1 items-center gap-3 px-4">
              <FiSearch className="shrink-0 text-xl text-slate-400" />

              <input
                type="text"
                placeholder="Search premium domains..."
                className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-slate-400"
              />
            </div>

            <button className="rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
              Search
            </button>
          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <span className="flex items-center gap-1.5">
              <FiCheckCircle className="text-emerald-600" />
              Verified listings
            </span>

            <span className="flex items-center gap-1.5">
              <FiShield className="text-emerald-600" />
              Secure transaction
            </span>

            <span className="flex items-center gap-1.5">
              <FiZap className="text-emerald-600" />
              Fast transfer
            </span>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="border-y border-slate-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
          <p className="mb-5 text-center text-sm font-semibold uppercase tracking-wider text-slate-400">
            Browse by category
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-950 hover:bg-slate-950 hover:text-white"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured domains */}
      <section id="domains" className="bg-slate-50/70 py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold text-blue-600">
                Featured Listings
              </p>

              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                Premium Domains for Sale
              </h2>

              <p className="mt-3 max-w-xl text-slate-600">
                Hand-picked domain names suitable for growing businesses and
                online brands.
              </p>
            </div>

            <Link
              href="/domains"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-950"
            >
              View all domains
              <FiArrowRight />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredDomains.map((domain) => (
              <div
                key={domain.name}
                className="group rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100">
                    <FiGlobe className="text-xl text-slate-700" />
                  </div>

                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    {domain.category}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-slate-950">
                  {domain.name}
                </h3>

                <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-5">
                  <div>
                    <p className="text-xs text-slate-400">Buy Now</p>
                    <p className="mt-1 text-lg font-bold text-slate-950">
                      {domain.price}
                    </p>
                  </div>

                  <button className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 text-white transition group-hover:translate-x-1">
                    <FiArrowRight />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sell domain CTA */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="relative overflow-hidden rounded-4xl bg-slate-950 px-6 py-14 text-white md:px-14 md:py-16">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

            <div className="relative max-w-2xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                <FiTag className="text-2xl" />
              </div>

              <h2 className="mt-6 text-3xl font-bold md:text-4xl">
                Have a Valuable Domain?
              </h2>

              <p className="mt-4 leading-7 text-slate-300">
                List your domain on DomainSaleBD and connect with buyers looking
                for premium domain names.
              </p>

              <Link
                href="/sell-domain"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
              >
                List Your Domain
                <FiArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="text-center">
            <p className="text-sm font-semibold text-blue-600">
              Simple Process
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              How DomainSaleBD Works
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Find a Domain",
                description:
                  "Search and browse our marketplace for the right domain for your brand.",
              },
              {
                number: "02",
                title: "Make Your Purchase",
                description:
                  "Choose a listed domain and contact us to complete the purchase securely.",
              },
              {
                number: "03",
                title: "Domain Transfer",
                description:
                  "After payment confirmation, the domain is transferred to your account.",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="rounded-3xl border border-slate-200 bg-white p-7"
              >
                <span className="text-sm font-bold text-blue-600">
                  {item.number}
                </span>

                <h3 className="mt-5 text-xl font-bold">{item.title}</h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 md:flex-row md:items-center md:justify-between md:px-6">
          <div>
            <p className="font-bold text-slate-950">DomainSaleBD.com</p>
            <p className="mt-1 text-sm text-slate-500">
              Premium domain marketplace for Bangladesh.
            </p>
          </div>

          <p className="text-sm text-slate-400">
            © 2026 DomainSaleBD. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}