import React from 'react';
import { Article } from '@/types';
import { UserIcon, CalendarIcon, ReadersIcon } from './icons/ArticleIcons';

interface ArticleCardProps {
  article: Article;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden group transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
      <div className="overflow-hidden">
        <img src={article.imageUrl} alt={article.title} className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110" />
      </div>
      <div className="p-5">
        <span className="bg-[#870f78] bg-opacity-10 text-[#870f78] text-xs font-semibold px-3 py-1 rounded-full">{article.category}</span>
        <h3 className="text-lg font-bold mt-3 mb-2 text-gray-800 group-hover:text-[#870f78] transition-colors">{article.title}</h3>
        <p className="text-gray-500 text-sm mb-4">{article.description}</p>
        <div className="flex items-center justify-between text-xs text-gray-500 border-t pt-3">
          <div className="flex items-center space-x-1.5"><UserIcon /><p>By <strong>{article.author}</strong></p></div>
          <div className="flex items-center space-x-1.5"><CalendarIcon /><p>{article.date}</p></div>
          <div className="flex items-center space-x-1.5"><ReadersIcon /><p>10+</p></div>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;