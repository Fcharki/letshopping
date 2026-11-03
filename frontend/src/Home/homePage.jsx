import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  RefreshCcw,
  ShieldCheck,
  ShoppingBag,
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
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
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
        <section className="relative overflow-hidden bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-600">
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-fuchsia-400/20 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-24">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white">
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                New season deals are live
              </span>

              <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Everything you love,
                <span className="block text-indigo-100">at prices you&apos;ll adore.</span>
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-indigo-100 sm:text-lg">
                Discover curated fashion, tech, and home essentials — all in one
                place. Fresh deals, honest prices, and delivery you can count on.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#deals"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-indigo-700 shadow-lg shadow-indigo-900/20 transition hover:-translate-y-0.5 hover:bg-indigo-50"
                >
                  Shop today&apos;s deals
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#categories"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Browse categories
                </a>
              </div>
            </div>

            <div className="hidden justify-self-end lg:block">
              <div className="w-full max-w-sm rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow">
                    <ShoppingBag className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">Today&apos;s picks</p>
                    <p className="text-xs text-indigo-100">Handpicked for you</p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {["Fashion & accessories", "Electronics & audio", "Home & kitchen"].map(
                    (item) => (
                      <div
                        key={item}
                        className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-3 text-sm text-white"
                      >
                        <span>{item}</span>
                        <ArrowRight className="h-4 w-4 text-indigo-100" />
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
            {BENEFITS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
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
                className="mb-8 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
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
                  activeClassName="!border-indigo-600 !bg-indigo-600 !text-white"
                  pageClassName="inline-flex h-10 min-w-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600"
                  previousClassName="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600"
                  nextClassName="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600"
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
