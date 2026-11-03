import React from 'react';
import { Link } from 'react-router-dom';
import GlobalRatingElement from '../reviews/globalRatingCounter';

const ProductCard = ({ product }) => {
  const now = new Date();
  const start = product.discountStartDate ? new Date(product.discountStartDate) : null;
  const end = product.discountEndDate ? new Date(product.discountEndDate) : null;
  const isActiveDeal =
    product.discount && product.discount > 0 && start && end && start <= now && end >= now;
  const discountedPrice = isActiveDeal
    ? (product.price * (1 - product.discount / 100)).toFixed(2)
    : null;

  return (
    <Link
      to={`/products/${product._id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-brand-teal/40 hover:shadow-xl hover:shadow-brand-teal/10"
    >
      {isActiveDeal && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-red-500 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
          -{product.discount}%
        </span>
      )}

      <div className="relative overflow-hidden bg-slate-100">
        <img
          src={product.imageURL}
          alt={product.name}
          loading="lazy"
          className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <GlobalRatingElement productId={product._id} />
        <h3 className="mt-2 line-clamp-1 text-sm font-semibold text-slate-900">
          {product.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            {isActiveDeal ? (
              <>
                <span className="text-lg font-bold text-red-600">${discountedPrice}</span>
                <span className="text-xs text-slate-400 line-through">${product.price}</span>
              </>
            ) : (
              <span className="text-lg font-bold text-slate-900">${product.price}</span>
            )}
          </div>
          <span className="inline-flex items-center rounded-full bg-brand-teal/10 px-3 py-1 text-xs font-semibold text-brand-teal transition group-hover:bg-brand-coral group-hover:text-white">
            View
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
