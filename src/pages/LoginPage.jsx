import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import { login, clearError, selectIsAuthenticated, selectAuthError } from '../store/slices/authSlice';
import { Button, Input } from '../components/ui';
import { ROUTES, SUCCESS, AUTH_CONFIG } from '../constants';

/**
 * LoginPage Component
 * Simple login page with credential validation
 */
const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const authError = useSelector(selectAuthError);

  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Clear any existing errors on mount
  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  // Redirect when authentication changes
  useEffect(() => {
    if (isAuthenticated) {
      toast.success(SUCCESS.LOGIN);
      const from = location.state?.from?.pathname || ROUTES.PRODUCTS;
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  // Event handlers
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    
    // Clear error when user starts typing
    if (authError) {
      dispatch(clearError());
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call delay for better UX
    await new Promise((resolve) => setTimeout(resolve, 500));

    dispatch(login(formData));
    setIsSubmitting(false);
  };

  // Redirect if already authenticated (after all hooks)
  if (isAuthenticated) {
    return null; // Will redirect via useEffect
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="px-8 pt-8 pb-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-linear-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <ShoppingBag className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">
              Welcome Back
            </h1>
            <p className="text-gray-500 mt-2">
              Sign in to access the product store
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-8 pb-8 space-y-5">
            <Input
              label="Username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter your username"
              required
              autoComplete="username"
              disabled={isSubmitting}
            />

            <div className="relative">
              <Input
                label="Password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                autoComplete="current-password"
                disabled={isSubmitting}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-9 text-gray-400 hover:text-gray-600"
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* Error Message */}
            {authError && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-100">
                <p className="text-sm text-red-600">{authError}</p>
              </div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              fullWidth
              loading={isSubmitting}
              className="mt-6"
            >
              Sign In
            </Button>

            {/* Demo Credentials */}
            <div className="mt-6 p-4 rounded-lg bg-gray-50 border border-gray-100">
              <p className="text-sm text-gray-500 text-center mb-2">
                Demo Credentials
              </p>
              <div className="text-sm text-center space-y-1">
                <p>
                  <span className="text-gray-500">Username:</span>{' '}
                  <code className="px-2 py-0.5 bg-gray-200 rounded text-gray-700">
                    {AUTH_CONFIG.VALID_USERNAME}
                  </code>
                </p>
                <p>
                  <span className="text-gray-500">Password:</span>{' '}
                  <code className="px-2 py-0.5 bg-gray-200 rounded text-gray-700">
                    {AUTH_CONFIG.VALID_PASSWORD}
                  </code>
                </p>
              </div>
            </div>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-400 mt-6">
          Built with React, Redux Toolkit & Tailwind CSS
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
