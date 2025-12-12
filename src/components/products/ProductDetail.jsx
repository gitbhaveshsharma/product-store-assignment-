import { useState } from 'react';
import { Star, Edit2, Trash2 } from 'lucide-react';
import { formatPrice, capitalizeWords } from '../../utils';
import { Button } from '../ui';

/**
 * ProductDetail Component
 * Shows detailed product information
 */
const ProductDetail = ({ product, onEdit, onDelete }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  if (!product) return null;

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400/50" />
        );
      } else {
        stars.push(
          <Star key={i} className="w-5 h-5 text-gray-300" />
        );
      }
    }
    return stars;
  };

  return (
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Image Section */}
        <div className="relative bg-gray-50 rounded-xl overflow-hidden aspect-square">
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 skeleton" />
          )}
          
          {!imageError ? (
            <img
              src={product.image}
              alt={product.title}
              className={`w-full h-full object-contain p-8 transition-opacity duration-300 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              Image not available
            </div>
          )}
        </div>

        {/* Details Section */}
        <div className="flex flex-col">
          {/* Category */}
          <span className="inline-flex self-start px-3 py-1 text-sm font-medium bg-blue-100 text-blue-700 rounded-full mb-3">
            {capitalizeWords(product.category)}
          </span>

          {/* Title */}
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {product.title}
          </h2>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-0.5">
              {renderStars(product.rating?.rate || 0)}
            </div>
            <span className="text-lg font-medium text-gray-700">
              {product.rating?.rate?.toFixed(1) || 'N/A'}
            </span>
            <span className="text-gray-400">|</span>
            <span className="text-gray-500">
              {product.rating?.count || 0} reviews
            </span>
          </div>

          {/* Price */}
          <p className="text-3xl font-bold text-blue-600 mb-6">
            {formatPrice(product.price)}
          </p>

          {/* Description */}
          <div className="flex-1">
            <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
              Description
            </h4>
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 mt-6 pt-6 border-t border-gray-100">
            <Button
              variant="primary"
              onClick={onEdit}
              className="flex-1 gap-2"
            >
              <Edit2 size={18} />
              Edit Product
            </Button>
            <Button
              variant="danger"
              onClick={onDelete}
              className="flex-1 gap-2"
            >
              <Trash2 size={18} />
              Delete
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
