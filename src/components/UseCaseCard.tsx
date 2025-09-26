import React from 'react';
import { LucideIcon } from 'lucide-react';

interface UseCaseCardProps {
  icon: LucideIcon;
  title: string;
  onClick?: () => void;
}

const UseCaseCard: React.FC<UseCaseCardProps> = ({ icon: Icon, title, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="w-full p-4 sm:p-6 lg:p-8 bg-white border border-gray-200 rounded-xl hover:border-blue-300 hover:shadow-md transition-all duration-200 group"
    >
      <div className="flex flex-col items-center space-y-3 sm:space-y-4">
        <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-200 transition-colors">
          <Icon className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-blue-500" />
        </div>
        <h3 className="font-medium text-gray-800 text-center text-sm sm:text-base leading-tight">
          {title}
        </h3>
      </div>
    </button>
  );
};

export default UseCaseCard;