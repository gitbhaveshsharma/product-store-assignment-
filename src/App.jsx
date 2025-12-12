import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './components';
import { LoginPage, ProductsPage } from './pages';
import { ROUTES } from './constants';

/**
 * App Component
 * Main application component with routing
 */
function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path={ROUTES.LOGIN} element={<LoginPage />} />

      {/* Protected Routes */}
      <Route
        path={ROUTES.PRODUCTS}
        element={
          <ProtectedRoute>
            <ProductsPage />
          </ProtectedRoute>
        }
      />

      {/* Default redirect */}
      <Route path={ROUTES.HOME} element={<Navigate to={ROUTES.PRODUCTS} replace />} />
      
      {/* Catch all - redirect to products */}
      <Route path="*" element={<Navigate to={ROUTES.PRODUCTS} replace />} />
    </Routes>
  );
}

export default App;
