import { MainLayout, ProductList } from '../components';

/**
 * ProductsPage Component
 * Main products listing page
 */
const ProductsPage = () => {
  return (
    <MainLayout>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Products
        </h1>
        <p className="text-gray-500 mt-1">
          Browse our collection of amazing products
        </p>
      </div>

      {/* Product List */}
      <ProductList />
    </MainLayout>
  );
};

export default ProductsPage;
