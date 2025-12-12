import { useRef, useCallback, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search } from 'lucide-react';
import { toast } from 'sonner';
import ProductCard from './ProductCard';
import ProductDetail from './ProductDetail';
import ProductEditForm from './ProductEditForm';
import { 
  ProductCardSkeleton, 
  ErrorMessage, 
  EmptyState, 
  Modal, 
  ConfirmDialog,
  Select,
} from '../ui';
import { 
  useGetProductsQuery, 
  useDeleteProductMutation 
} from '../../store/api/productApi';
import {
  setSearchQuery,
  setSelectedCategory,
  openProductDetail,
  closeProductDetail,
  openEditModal,
  closeEditModal,
  openDeleteConfirm,
  closeDeleteConfirm,
  loadMore,
  selectSearchQuery,
  selectSelectedCategory,
  selectIsProductDetailOpen,
  selectIsEditModalOpen,
  selectIsDeleteConfirmOpen,
  selectSelectedProductId,
  selectDisplayedCount,
} from '../../store/slices/uiSlice';
import { CATEGORIES, SUCCESS, ERRORS, PAGINATION } from '../../constants';
import { capitalizeWords, debounce } from '../../utils';

/**
 * ProductList Component
 * Main product listing with infinite scroll, search, and filters
 */
const ProductList = () => {
  const dispatch = useDispatch();
  const observerRef = useRef(null);
  
  // Redux selectors
  const searchQuery = useSelector(selectSearchQuery);
  const selectedCategory = useSelector(selectSelectedCategory);
  const isProductDetailOpen = useSelector(selectIsProductDetailOpen);
  const isEditModalOpen = useSelector(selectIsEditModalOpen);
  const isDeleteConfirmOpen = useSelector(selectIsDeleteConfirmOpen);
  const selectedProductId = useSelector(selectSelectedProductId);
  const displayedCount = useSelector(selectDisplayedCount);

  // API queries
  const { 
    data: products = [], 
    isLoading, 
    isError, 
    refetch,
    isFetching,
  } = useGetProductsQuery();

  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();

  // Filter products based on search and category
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = !searchQuery || 
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = !selectedCategory || 
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, selectedCategory]);

  // Products to display (for infinite scroll)
  const displayedProducts = useMemo(() => {
    return filteredProducts.slice(0, displayedCount);
  }, [filteredProducts, displayedCount]);

  const hasMore = displayedCount < filteredProducts.length;

  // Get selected product
  const selectedProduct = useMemo(() => {
    return products.find((p) => p.id === selectedProductId);
  }, [products, selectedProductId]);

  // Debounced search handler
  const debouncedSearch = useMemo(
    () => debounce((value) => dispatch(setSearchQuery(value)), 300),
    [dispatch]
  );

  const handleSearchChange = (e) => {
    debouncedSearch(e.target.value);
  };

  const handleCategoryChange = (e) => {
    dispatch(setSelectedCategory(e.target.value));
  };

  const handleProductClick = (product) => {
    dispatch(openProductDetail(product.id));
  };

  const handleCloseDetail = () => {
    dispatch(closeProductDetail());
  };

  const handleEditClick = () => {
    dispatch(openEditModal());
  };

  const handleCloseEdit = () => {
    dispatch(closeEditModal());
  };

  const handleDeleteClick = () => {
    dispatch(openDeleteConfirm());
  };

  const handleCloseDeleteConfirm = () => {
    dispatch(closeDeleteConfirm());
  };

  const handleConfirmDelete = async () => {
    if (!selectedProductId) return;

    try {
      await deleteProduct(selectedProductId).unwrap();
      toast.success(SUCCESS.PRODUCT_DELETED);
      dispatch(closeDeleteConfirm());
      dispatch(closeProductDetail());
    } catch (error) {
      console.error('Failed to delete product:', error);
      toast.error(ERRORS.DELETE_PRODUCT);
    }
  };

  // Infinite scroll observer
  const lastProductRef = useCallback(
    (node) => {
      if (isLoading || isFetching) return;
      
      if (observerRef.current) {
        observerRef.current.disconnect();
      }

      observerRef.current = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && hasMore) {
            dispatch(loadMore());
          }
        },
        { threshold: 0.1, rootMargin: `${PAGINATION.INFINITE_SCROLL_THRESHOLD}px` }
      );

      if (node) {
        observerRef.current.observe(node);
      }
    },
    [isLoading, isFetching, hasMore, dispatch]
  );

  // Category options for select
  const categoryOptions = CATEGORIES.map((cat) => ({
    value: cat,
    label: capitalizeWords(cat),
  }));

  // Render loading skeletons
  if (isLoading) {
    return (
      <div className="space-y-6">
        {/* Filter skeleton */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="skeleton h-11 flex-1 rounded-lg" />
          <div className="skeleton h-11 w-full sm:w-48 rounded-lg" />
        </div>
        
        {/* Products skeleton grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </div>
      </div>
    );
  }

  // Render error state
  if (isError) {
    return (
      <ErrorMessage
        title="Failed to load products"
        message={ERRORS.FETCH_PRODUCTS}
        onRetry={refetch}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search products..."
            defaultValue={searchQuery}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                     hover:border-gray-400 transition-colors"
          />
        </div>

        {/* Category Filter */}
        <Select
          options={categoryOptions}
          value={selectedCategory}
          onChange={handleCategoryChange}
          placeholder="All Categories"
          className="w-full sm:w-48"
        />
      </div>

      {/* Results count */}
      <p className="text-sm text-gray-500">
        Showing {displayedProducts.length} of {filteredProducts.length} products
        {isFetching && ' (refreshing...)'}
      </p>

      {/* Products Grid or Empty State */}
      {displayedProducts.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayedProducts.map((product, index) => {
              const isLast = index === displayedProducts.length - 1;
              return (
                <div
                  key={product.id}
                  ref={isLast ? lastProductRef : null}
                >
                  <ProductCard
                    product={product}
                    onClick={handleProductClick}
                  />
                </div>
              );
            })}
          </div>

          {/* Loading more indicator or End message */}
          {hasMore ? (
            <div className="flex justify-center py-8">
              <div className="flex items-center gap-2 text-gray-500">
                <div className="w-5 h-5 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin" />
                <span>Loading more products...</span>
              </div>
            </div>
          ) : (
            <div className="flex justify-center py-8">
              <p className="text-gray-400 text-sm">
                {filteredProducts.length > 0 
                  ? `✓ All ${filteredProducts.length} products loaded`
                  : 'No products to display'}
              </p>
            </div>
          )}
        </>
      ) : (
        <EmptyState
          title="No products found"
          message="Try adjusting your search query or category filter."
        />
      )}

      {/* Product Detail Modal */}
      <Modal
        isOpen={isProductDetailOpen}
        onClose={handleCloseDetail}
        title="Product Details"
        size="lg"
      >
        <ProductDetail
          product={selectedProduct}
          onEdit={handleEditClick}
          onDelete={handleDeleteClick}
        />
      </Modal>

      {/* Edit Product Modal */}
      <ProductEditForm
        product={selectedProduct}
        isOpen={isEditModalOpen}
        onClose={handleCloseEdit}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={isDeleteConfirmOpen}
        onClose={handleCloseDeleteConfirm}
        onConfirm={handleConfirmDelete}
        title="Delete Product"
        message={`Are you sure you want to delete "${selectedProduct?.title}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        isLoading={isDeleting}
        variant="danger"
      />
    </div>
  );
};

export default ProductList;
