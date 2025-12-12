import { AlertCircle, RefreshCw } from 'lucide-react';
import Button from './Button';

/**
 * ErrorMessage Component
 * Displays error state with retry option
 */
const ErrorMessage = ({
  title = 'Something went wrong',
  message = 'An unexpected error occurred. Please try again.',
  onRetry,
  showRetry = true,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mb-4">
        <AlertCircle className="w-8 h-8 text-red-500" />
      </div>
      
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        {title}
      </h3>
      
      <p className="text-gray-600 max-w-md mb-6">
        {message}
      </p>
      
      {showRetry && onRetry && (
        <Button
          variant="primary"
          onClick={onRetry}
          className="gap-2"
        >
          <RefreshCw size={16} />
          Try Again
        </Button>
      )}
    </div>
  );
};

export default ErrorMessage;
