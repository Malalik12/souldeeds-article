"use client";
import React, { useState } from 'react';
import { Article } from '@/types';
import { UserIcon, CalendarIcon, ReadersIcon } from './icons/ArticleIcons';

const categories = ['All', 'Faith & Values', 'Relationships', 'Community & Service', 'Personal Growth', 'Faith & Lifestyle'];

const latestArticlesData: Article[] = [
  {
    id: 1,
    category: 'Faith & Lifestyle',
    date: '21, July',
    title: 'Halal Dating vs. Soulful Marriage: Understanding the Difference',
    description: 'Explore Faith, Values, and Meaningful Connections',
    author: 'Admin',
    imageUrl: '/latest-article-left.png', // Image path updated
  },
  {
    id: 2,
    category: 'Faith & Lifestyle',
    date: '21, July',
    title: 'How to Build a Profile That Reflects Your True Self',
    description: 'Explore Faith, Values, and Meaningful Connections',
    author: 'Admin',
    imageUrl: '/latest-article-right-1.png', // Image path updated
  },
  {
    id: 3,
    category: 'Faith & Lifestyle',
    date: '21, July',
    title: 'Practicing Gratitude in Relationships',
    description: 'Explore Faith, Values, and Meaningful Connections',
    author: 'Admin',
    imageUrl: '/latest-article-right-2.png', // Image path updated
  },
    {
    id: 4,
    category: 'Faith & Lifestyle',
    date: '21, July',
    title: 'The Role of Service in Building Lasting Bonds',
    description: 'Explore Faith, Values, and Meaningful Connections',
    author: 'Admin',
    imageUrl: '/latest-article-right-3.png', // Image path updated
  },
];

const ChevronRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
    </svg>
)

const LatestArticles: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <section className="my-16">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 relative inline-block">
          Latest <span className="text-[#89147e]">Articles</span>
          <span className="absolute -bottom-2 left-0 w-20 h-1 bg-[#89147e] rounded-full"></span>
        </h2>
        <button className="bg-rose-50 text-[#87117c] font-semibold py-2.5 px-6 border border-[#87117c] rounded-full hover:bg-[#87117c]/10 transition-all duration-300">
          See All
        </button>
      </div>
      
      {/* Removed -mx-4 px-4 for proper alignment */}
      <div className="flex items-center space-x-3 mb-10 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors duration-300 whitespace-nowrap ${
              activeCategory === category
                ? 'bg-[#870f78] text-white shadow-md'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
            }`}
          >
            {category}
          </button>
        ))}
         <button className="flex-shrink-0 w-9 h-9 rounded-full bg-[#870f78] text-white hover:bg-[#6a0c5e] flex items-center justify-center shadow-md">
            <ChevronRightIcon />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-8 gap-y-12 items-stretch">
        {/* Large Article */}
        <div className="group flex flex-col h-full">
          <div className="rounded-2xl overflow-hidden mb-4 shadow-lg flex-grow">
            <img src={latestArticlesData[0].imageUrl} alt={latestArticlesData[0].title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div>
            <span className="bg-rose-50 text-[#870f78] text-xs font-semibold px-3 py-1 rounded-full">{latestArticlesData[0].category}</span>
            <h3 className="text-2xl font-bold my-3 text-gray-800 group-hover:text-[#870f78] transition-colors">{latestArticlesData[0].title}</h3>
            <p className="text-gray-500 mb-4">{latestArticlesData[0].description}</p>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
               <div className="flex items-center space-x-1.5"><UserIcon /><p>By <strong>{latestArticlesData[0].author}</strong></p></div>
               <div className="flex items-center space-x-1.5"><CalendarIcon /><p>{latestArticlesData[0].date}</p></div>
               <div className="flex items-center space-x-1.5"><ReadersIcon /><p>10+</p></div>
            </div>
          </div>
        </div>

        {/* Small Articles */}
        <div className="space-y-6">
          {latestArticlesData.slice(1).map(article => (
            <div key={article.id} className="flex items-start sm:items-center space-x-6 group">
              <div className="w-1/3 sm:w-1/4 flex-shrink-0 rounded-xl overflow-hidden shadow-md">
                <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover aspect-square transition-transform duration-500 group-hover:scale-110"/>
              </div>
              <div className="w-2/3 sm:w-3/4">
                <span className="bg-rose-50 text-[#870f78] text-xs font-semibold px-3 py-1 rounded-full">{article.category}</span>
                <h4 className="font-bold text-lg my-2 text-gray-800 group-hover:text-[#870f78] transition-colors leading-tight">{article.title}</h4>
                <p className="text-sm text-gray-500 mb-3 hidden sm:block">{article.description}</p>
                 <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
                    <div className="flex items-center space-x-1"><UserIcon /><p>By <strong>{article.author}</strong></p></div>
                    <div className="flex items-center space-x-1"><CalendarIcon /><p>{article.date}</p></div>
                    <div className="flex items-center space-x-1"><ReadersIcon /><p>10+</p></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestArticles;