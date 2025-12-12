import { useState } from 'react';
import { Star } from 'lucide-react';
import { formatPrice, truncateText, capitalizeWords } from '../../utils';

/**
 * ProductCard Component
 * Displays a single product in the grid
 */
const ProductCard = ({ product, onClick }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleClick = () => {
    onClick(product);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick(product);
    }
  };

  return (
    <article
      className="product-card bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer animate-fade-in"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${product.title}`}
    >
      {/* Image Container */}
      <div className="relative h-48 bg-gray-50 overflow-hidden">
        {/* Loading placeholder */}
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 skeleton" />
        )}
        
        {/* Product Image */}
        {!imageError ? (
          <img
            src={product.image}
            alt={product.title}
            className={`w-full h-full object-contain p-4 transition-opacity duration-300 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <span>Image not available</span>
          </div>
        )}

        {/* Category Badge */}
        <span className="absolute top-3 left-3 px-2.5 py-1 text-xs font-medium bg-white/90 backdrop-blur-sm text-gray-700 rounded-full shadow-sm">
          {capitalizeWords(product.category)}
        </span>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h3 className="font-medium text-gray-900 mb-2 line-clamp-2 min-h-[3rem]">
          {truncateText(product.title, 60)}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
          <span className="text-sm font-medium text-gray-700">
            {product.rating?.rate?.toFixed(1) || 'N/A'}
          </span>
          <span className="text-sm text-gray-400">
            ({product.rating?.count || 0})
          </span>
        </div>

        {/* Price */}
        <p className="text-xl font-bold text-blue-600">
          {formatPrice(product.price)}
        </p>
      </div>
    </article>
  );
};

export default ProductCard;
