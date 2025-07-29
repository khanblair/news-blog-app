import { BookOpen, FileText } from 'lucide-react';

export default function ArticlePlaceholder({ category = 'general', className = '' }) {
  const getCategoryIcon = () => {
    switch (category) {
      case 'university':
        return <BookOpen className="w-16 h-16 text-navy-blue-600 dark:text-navy-blue-400" />;
      case 'sports':
        return <FileText className="w-16 h-16 text-green-400" />;
      case 'regional':
        return <FileText className="w-16 h-16 text-purple-400" />;
      case 'national':
        return <FileText className="w-16 h-16 text-red-400" />;
      case 'world':
        return <FileText className="w-16 h-16 text-yellow-400" />;
      default:
        return <FileText className="w-16 h-16 text-gray-400" />;
    }
  };

  return (
    <div className={`bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center ${className}`}>
      <div className="text-center">
        {getCategoryIcon()}
        <p className="mt-2 text-sm text-gray-500 font-medium">
          {category.charAt(0).toUpperCase() + category.slice(1)} News
        </p>
      </div>
    </div>
  );
}
