import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Percent,
  RefreshCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import ProductCard from "../components/product/productCard";
import Categories from "../components/categories/categories";
import BannerList from "../components/banners/userBannerList";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./../redux/productSlice";
import ReactPaginate from "react-paginate";

const BENEFITS = [
  {
    icon: Truck,
    title: "Fast delivery",
    description: "Orders shipped within 24 hours",
  },
  {
    icon: RefreshCcw,
    title: "Easy returns",
    description: "14-day no-questions returns",
  },
  {
    icon: ShieldCheck,
    title: "Secure checkout",
    description: "Protected payments every time",
  },
  {
    icon: BadgeCheck,
    title: "Curated quality",
    description: "Only products we would buy",
  },
];

const SectionHeading = ({ eyebrow, title, description }) => (
  <div className="mb-8">
    {eyebrow && (
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-coral">
        {eyebrow}
      </p>
    )}
    <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
      {title}
    </h2>
    {description && (
      <p className="mt-2 max-w-2xl text-sm text-slate-500 sm:text-base">
        {description}
      </p>
    )}
  </div>
);

const ProductSkeleton = () => (
  <div className="animate-pulse rounded-2xl border border-slate-200 bg-white p-4">
    <div className="mb-4 h-48 rounded-xl bg-slate-100" />
    <div className="mb-2 h-4 w-2/3 rounded bg-slate-100" />
    <div className="h-4 w-1/3 rounded bg-slate-100" />
  </div>
);

const HomePage = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);
  const { status, error } = useSelector((state) => state.products);

  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 8;

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts("deals=true"));
    }
  }, [status, dispatch]);

  const startIndex = currentPage * itemsPerPage;
  const paginatedProducts = products.slice(startIndex, startIndex + itemsPerPage);

  const handlePageClick = (event) => {
    setCurrentPage(event.selected);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-brand-ink/10 bg-brand-paper">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage: "radial-gradient(#16151a 1px, transparent 0)",
              backgroundSize: "22px 22px",
            }}
          />

          <div className="relative mx-auto grid max-w-7xl gap-14 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:pb-24 lg:pt-20">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-1.5">
                  <span className="h-3 w-3 rounded-full bg-brand-coral ring-2 ring-brand-paper" />
                  <span className="h-3 w-3 rounded-full bg-brand-teal ring-2 ring-brand-paper" />
                  <span className="h-3 w-3 rounded-full bg-brand-sun ring-2 ring-brand-paper" />
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-ink/60">
                  The Let&apos;Shopping edit
                </p>
              </div>

              <h1 className="mt-6 font-black leading-[0.92] tracking-tight text-brand-ink text-5xl sm:text-6xl lg:text-7xl">
                Good finds,
                <br />
                <span className="relative inline-block">
                  <span className="relative z-10 italic">fair</span>
                  <span className="absolute inset-x-0 bottom-1.5 z-0 h-3 -rotate-1 bg-brand-coral/70 sm:h-4" />
                </span>{" "}
                prices.
              </h1>

              <p className="mt-6 max-w-md text-base leading-relaxed text-brand-ink/70 sm:text-lg">
                A tight edit of fashion, tech, and home essentials — chosen for
                quality, priced for real life.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#deals"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-ink px-6 py-3 text-sm font-semibold text-brand-paper transition hover:-translate-y-0.5 hover:bg-brand-coral hover:text-white"
                >
                  Shop today&apos;s deals
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#categories"
                  className="inline-flex items-center gap-2 rounded-full border border-brand-ink/20 px-6 py-3 text-sm font-semibold text-brand-ink transition hover:border-brand-ink hover:bg-brand-ink/5"
                >
                  Browse categories
                </a>
              </div>

              <div className="mt-10 flex items-center gap-5 text-xs font-medium text-brand-ink/60">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-teal" />
                  Curated weekly
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-sun" />
                  Free returns
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-coral" />
                  Real prices
                </span>
              </div>
            </div>

            <div className="relative mx-auto hidden min-h-[420px] w-full max-w-md lg:block">
              <div className="absolute right-0 top-0 h-60 w-56 rotate-3 rounded-3xl bg-brand-teal p-6 text-white shadow-xl shadow-brand-teal/20 transition hover:rotate-1">
                <Sparkles className="h-7 w-7" />
                <p className="mt-16 text-2xl font-bold leading-tight">New in this week</p>
                <p className="mt-2 text-sm text-white/70">Fresh drops, every Friday.</p>
              </div>

              <div className="absolute left-0 top-24 h-52 w-48 -rotate-6 rounded-3xl bg-brand-coral p-6 text-white shadow-xl shadow-brand-coral/25 transition hover:-rotate-3">
                <Percent className="h-7 w-7" />
                <p className="mt-10 text-5xl font-black leading-none">30%</p>
                <p className="mt-2 text-sm text-white/80">off seasonal picks</p>
              </div>

              <div className="absolute bottom-0 right-6 h-40 w-60 rotate-2 rounded-3xl bg-brand-sun p-6 text-brand-ink shadow-xl shadow-brand-sun/30 transition hover:rotate-0">
                <ShoppingBag className="h-7 w-7" />
                <p className="mt-8 text-lg font-bold leading-tight">
                  Curated essentials for every room
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
            {BENEFITS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-teal/10 text-brand-teal">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          {/* Banners / deals */}
          <section id="deals" className="scroll-mt-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading
                eyebrow="Handpicked"
                title="Our good deals"
                description="Limited-time offers across our most-loved collections."
              />
            </div>
            <BannerList />
          </section>

          {/* Categories */}
          <section id="categories" className="mt-14 scroll-mt-24">
            <SectionHeading
              eyebrow="Explore"
              title="Browse our categories"
              description="Find exactly what you need by shopping a category."
            />
            <Categories showHeading={false} />
          </section>

          {/* Products */}
          <section id="products" className="mt-14 scroll-mt-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading
                eyebrow="Recommended"
                title="You may like"
                description="Popular picks our shoppers keep coming back for."
              />
              <Link
                to="/products"
                className="mb-8 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-teal transition hover:text-brand-coral"
              >
                View all products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {status === "loading" ? (
                Array.from({ length: itemsPerPage }).map((_, index) => (
                  <ProductSkeleton key={index} />
                ))
              ) : error ? (
                <div className="col-span-full rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
                  Unable to load products right now: {error}
                </div>
              ) : products && products.length > 0 ? (
                paginatedProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))
              ) : (
                <div className="col-span-full rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                  No deals available yet. Check back soon!
                </div>
              )}
            </div>

            {products.length > itemsPerPage && (
              <div className="mt-10 flex justify-center">
                <ReactPaginate
                  previousLabel="Previous"
                  nextLabel="Next"
                  breakLabel="..."
                  pageCount={Math.ceil(products.length / itemsPerPage)}
                  marginPagesDisplayed={2}
                  pageRangeDisplayed={3}
                  onPageChange={handlePageClick}
                  containerClassName="flex flex-wrap items-center justify-center gap-2"
                  activeClassName="!border-brand-ink !bg-brand-ink !text-brand-paper"
                  pageClassName="inline-flex h-10 min-w-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 transition hover:border-brand-coral hover:text-brand-coral"
                  previousClassName="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition hover:border-brand-coral hover:text-brand-coral"
                  nextClassName="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition hover:border-brand-coral hover:text-brand-coral"
                  disabledClassName="cursor-not-allowed opacity-50"
                />
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default HomePage;
