import { Package } from 'lucide-react';

/**
 * EmptyState Component
 * Displays when no items are found
 */
const EmptyState = ({
  title = 'No items found',
  message = 'Try adjusting your search or filters.',
  icon: Icon = Package,
  action,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
        <Icon className="w-10 h-10 text-gray-400" />
      </div>
      
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        {title}
      </h3>
      
      <p className="text-gray-500 max-w-md mb-6">
        {message}
      </p>
      
      {action}
    </div>
  );
};

export default EmptyState;
