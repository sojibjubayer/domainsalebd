import Link from "next/link";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheckCircle,
  FiGlobe,
  FiMenu,
  FiSearch,
  FiShield,
  FiTag,
  FiTrendingUp,
} from "react-icons/fi";

const domains = [
  { name: "digitalbd.com", category: "Technology", price: "৳85,000" },
  { name: "shopbd.com", category: "Ecommerce", price: "৳120,000" },
  { name: "propertybd.com", category: "Real Estate", price: "৳150,000" },
  { name: "startupbd.com", category: "Business", price: "৳110,000" },
  { name: "foodbd.com", category: "Food", price: "৳95,000" },
  { name: "travelbangla.com", category: "Travel", price: "৳65,000" },
];

const categories = [
  "Business",
  "Technology",
  "Ecommerce",
  "Finance",
  "Real Estate",
  "Travel",
  "Education",
  "Health",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-emerald-500 text-white shadow-lg shadow-blue-500/20">
              <FiGlobe className="text-xl" />
            </div>

            <div>
              <p className="text-lg font-extrabold tracking-tight">
                DomainSaleBD
              </p>
              <p className="hidden text-[11px] text-slate-500 sm:block">
                Premium Domain Marketplace
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            <Link
              href="#domains"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
            >
              Domains
            </Link>

            <Link
              href="#categories"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
            >
              Categories
            </Link>

            <Link
              href="#how-it-works"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
            >
              How It Works
            </Link>

            <Link
              href="/contact"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/sell-domain"
              className="hidden rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 sm:inline-flex"
            >
              Sell Domain
            </Link>

            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 lg:hidden"
              aria-label="Open menu"
            >
              <FiMenu className="text-xl" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-100">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-blue-100 blur-3xl" />
        <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-emerald-100 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700 sm:text-sm">
              <FiTrendingUp />
              Premium domains for growing brands
            </div>

            <h1 className="mt-6 text-4xl font-black tracking-[-0.04em] sm:text-5xl lg:text-7xl">
              Find the right domain
              <span className="block bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
                for your next big idea.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Buy memorable, business-ready domain names for startups,
              ecommerce stores, agencies and growing companies.
            </p>

            {/* Search */}
            <div className="mx-auto mt-9 max-w-3xl">
              <div className="flex flex-col gap-2 rounded-3xl border border-slate-200 bg-white p-2 shadow-[0_20px_60px_-20px_rgba(37,99,235,0.18)] sm:flex-row">
                <div className="flex min-h-14 flex-1 items-center gap-3 rounded-2xl bg-slate-50 px-4">
                  <FiSearch className="shrink-0 text-xl text-slate-400" />

                  <input
                    type="text"
                    placeholder="Search premium domains..."
                    className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                  />
                </div>

                <button className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 px-7 text-sm font-semibold text-white transition hover:from-blue-700 hover:to-blue-800">
                  Search Domains
                  <FiArrowRight />
                </button>
              </div>

              <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <FiCheckCircle className="text-emerald-500" />
                  Quality listings
                </span>

                <span className="flex items-center gap-2">
                  <FiShield className="text-emerald-500" />
                  Secure process
                </span>

                <span className="flex items-center gap-2">
                  <FiGlobe className="text-emerald-500" />
                  Easy transfer
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600">
                Browse Categories
              </p>

              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Find domains by industry
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Domain Listings */}
      <section id="domains" className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
                Domain Marketplace
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                Premium domains ready to buy
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                Discover brandable names with strong business and marketing
                potential.
              </p>
            </div>

            <Link
              href="/domains"
              className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700"
            >
              View all domains
              <FiArrowRight />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {domains.map((domain) => (
              <article
                key={domain.name}
                className="group rounded-[28px] border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_22px_60px_-25px_rgba(37,99,235,0.28)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <FiGlobe className="text-xl" />
                  </div>

                  <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                    {domain.category}
                  </span>
                </div>

                <h3 className="mt-7 break-all text-xl font-extrabold tracking-tight sm:text-2xl">
                  {domain.name}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Premium business domain
                </p>

                <div className="mt-7 flex items-end justify-between border-t border-slate-100 pt-5">
                  <div>
                    <p className="text-xs text-slate-400">Buy now</p>
                    <p className="mt-1 text-xl font-black">{domain.price}</p>
                  </div>

                  <button className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white transition group-hover:bg-emerald-500">
                    <FiArrowUpRight />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-slate-950 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-400">
              Simple Process
            </p>

            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              From search to ownership
            </h2>

            <p className="mt-4 text-sm leading-6 text-slate-400 sm:text-base">
              A simple process for buying and transferring premium domains.
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {[
              {
                number: "01",
                title: "Find Your Domain",
                text: "Search our marketplace and choose a domain that fits your brand.",
              },
              {
                number: "02",
                title: "Confirm Purchase",
                text: "Confirm availability, price and transaction details.",
              },
              {
                number: "03",
                title: "Transfer Ownership",
                text: "Complete the transfer and receive the domain in your registrar account.",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="rounded-[28px] border border-white/10 bg-white/[0.04] p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-500/15 text-sm font-bold text-blue-400">
                  {item.number}
                </div>

                <h3 className="mt-7 text-xl font-bold">{item.title}</h3>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-3">
          {[
            {
              icon: FiShield,
              title: "Safe buying process",
              text: "Structured steps to make your domain purchase smoother and safer.",
            },
            {
              icon: FiCheckCircle,
              title: "Quality domain names",
              text: "Explore domain names selected for brand and commercial value.",
            },
            {
              icon: FiTag,
              title: "Easy selling",
              text: "List your domain and connect with buyers looking for premium names.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-[28px] border border-slate-200 bg-slate-50/50 p-7"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-emerald-500 text-xl text-white">
                  <Icon />
                </div>

                <h3 className="mt-6 text-xl font-bold">{item.title}</h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[34px] bg-gradient-to-r from-blue-600 to-emerald-500 p-[1px]">
          <div className="rounded-[33px] bg-slate-950 px-6 py-10 text-white sm:px-10 sm:py-14 lg:px-14">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-emerald-400">
                  Domain Owners
                </p>

                <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                  Have a domain you want to sell?
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
                  Submit your domain to DomainSaleBD and reach buyers looking
                  for strong, memorable domain names.
                </p>
              </div>

              <Link
                href="/sell-domain"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-6 py-4 text-sm font-bold text-slate-950 transition hover:bg-slate-100 sm:w-auto"
              >
                Sell Your Domain
                <FiArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-emerald-500 text-white">
                <FiGlobe />
              </div>

              <div>
                <p className="font-extrabold">DomainSaleBD</p>
                <p className="text-xs text-slate-500">
                  Premium Domain Marketplace
                </p>
              </div>
            </Link>

            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500">
              <Link href="/domains" className="hover:text-blue-600">
                Domains
              </Link>

              <Link href="/sell-domain" className="hover:text-blue-600">
                Sell Domain
              </Link>

              <Link href="/contact" className="hover:text-blue-600">
                Contact
              </Link>

              <Link href="/privacy" className="hover:text-blue-600">
                Privacy
              </Link>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-200 pt-6 text-xs text-slate-400">
            © 2026 DomainSaleBD.com. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}