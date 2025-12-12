import { cn } from '../../utils';

/**
 * Skeleton Component
 * Loading placeholder with shimmer animation
 */
const Skeleton = ({ className = '', variant = 'rect', ...props }) => {
  const variants = {
    rect: 'rounded-lg',
    circle: 'rounded-full',
    text: 'rounded h-4',
  };

  return (
    <div
      className={cn('skeleton bg-gray-200', variants[variant], className)}
      {...props}
    />
  );
};

/**
 * ProductCardSkeleton Component
 * Skeleton loader for product cards
 */
export const ProductCardSkeleton = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Image placeholder */}
      <Skeleton className="w-full h-48" />
      
      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Category */}
        <Skeleton className="h-4 w-20" variant="text" />
        
        {/* Title */}
        <Skeleton className="h-5 w-full" variant="text" />
        <Skeleton className="h-5 w-3/4" variant="text" />
        
        {/* Price */}
        <Skeleton className="h-6 w-24" variant="text" />
      </div>
    </div>
  );
};

/**
 * ProductDetailSkeleton Component
 * Skeleton loader for product detail view
 */
export const ProductDetailSkeleton = () => {
  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Image */}
        <Skeleton className="w-full h-80 rounded-xl" />
        
        {/* Details */}
        <div className="space-y-4">
          {/* Category */}
          <Skeleton className="h-4 w-24" variant="text" />
          
          {/* Title */}
          <Skeleton className="h-8 w-full" variant="text" />
          <Skeleton className="h-8 w-2/3" variant="text" />
          
          {/* Rating */}
          <div className="flex items-center gap-2">
            <Skeleton className="h-5 w-24" variant="text" />
            <Skeleton className="h-5 w-16" variant="text" />
          </div>
          
          {/* Price */}
          <Skeleton className="h-10 w-32" variant="text" />
          
          {/* Description */}
          <div className="space-y-2 pt-4">
            <Skeleton className="h-4 w-full" variant="text" />
            <Skeleton className="h-4 w-full" variant="text" />
            <Skeleton className="h-4 w-full" variant="text" />
            <Skeleton className="h-4 w-3/4" variant="text" />
          </div>
          
          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <Skeleton className="h-10 w-24 rounded-lg" />
            <Skeleton className="h-10 w-24 rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skeleton;
