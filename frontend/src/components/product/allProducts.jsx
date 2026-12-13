import React, { useEffect, useState } from "react";
import axios from "axios";
import ReactPaginate from "react-paginate";
import Navbar from "../layout/navbar";
import Footer from "../layout/footer";
import ProductCard from "./productCard";

const apiUrl = import.meta.env.VITE_APP_API_URL;
const ITEMS_PER_PAGE = 12;

const ProductSkeleton = () => (
  <div className="animate-pulse rounded-2xl border border-slate-200 bg-white p-4">
    <div className="mb-4 h-48 rounded-xl bg-slate-100" />
    <div className="mb-2 h-4 w-2/3 rounded bg-slate-100" />
    <div className="h-4 w-1/3 rounded bg-slate-100" />
  </div>
);

const AllProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);

  useEffect(() => {
    const fetchAllProducts = async () => {
      setStatus("loading");
      setError(null);

      try {
        const response = await axios.get(`${apiUrl}/api/products`);
        if (response.data && Array.isArray(response.data)) {
          setProducts(response.data);
          setStatus("succeeded");
        } else {
          setError("Unexpected response structure.");
          setStatus("failed");
        }
      } catch (err) {
        setError(err.message || "Failed to fetch products.");
        setStatus("failed");
      }
    };

    fetchAllProducts();
  }, []);

  const pageCount = Math.ceil(products.length / ITEMS_PER_PAGE);
  const startIndex = currentPage * ITEMS_PER_PAGE;
  const paginatedProducts = products.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageClick = (event) => {
    setCurrentPage(event.selected);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <header className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-coral">
              Shop
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              All products
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-500 sm:text-base">
              Browse the full Let&apos;Shopping catalogue.
            </p>
          </header>

          {status === "loading" ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: ITEMS_PER_PAGE }).map((_, index) => (
                <ProductSkeleton key={index} />
              ))}
            </div>
          ) : status === "failed" ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
              Unable to load products right now: {error}
            </div>
          ) : products.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>

              {pageCount > 1 && (
                <div className="mt-10 flex justify-center">
                  <ReactPaginate
                    previousLabel="Previous"
                    nextLabel="Next"
                    breakLabel="..."
                    pageCount={pageCount}
                    forcePage={currentPage}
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
            </>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
              No products available yet. Check back soon!
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default AllProductsPage;
