import React from 'react';
import { Link } from 'react-router-dom';
import GlobalRatingElement from '../reviews/globalRatingCounter'; 


const ProductCard = ({ product }) => { {/* Pass product ID as props */}

  const now = new Date();
  const start = product.discountStartDate ? new Date(product.discountStartDate) : null;
  const end = product.discountEndDate ? new Date(product.discountEndDate) : null;
  const isActiveDeal = product.discount && product.discount > 0 && start && end && start <= now && end >= now;
  const discountedPrice = isActiveDeal ? (product.price * (1 - product.discount / 100)).toFixed(2) : null;

  return (
    <div className="p-4 border shadow-md rounded hover:shadow-lg relative">
      {isActiveDeal && (
        <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
          -{product.discount}%
        </span>
      )}
      <Link to={`/products/${product._id}`}>
        <img src={product.imageURL} alt={product.name} className="w-full h-48 object-cover mb-4 border rounded shadow-sm" />
        <GlobalRatingElement productId={product._id} /> 
        <p className="text-gray-900 mt-3">{product.description}</p>
        <div className="mt-3 flex items-center gap-2">
          {isActiveDeal ? (
            <>
              <span className="text-gray-400 text-sm line-through">${product.price}</span>
              <span className="text-red-600 font-bold text-xl">${discountedPrice}</span>
            </>
          ) : (
            <span className="text-xl font-bold">${product.price}</span>
          )}
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
