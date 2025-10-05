import React from 'react';
import { Article } from '@/types';
import ArticleCard from './ArticleCard';

const topReadsData: Article[] = [
  {
    id: 1,
    category: 'Faith & Lifestyle',
    date: '21, July',
    title: "How to Balance Faith & Love in Today's World",
    description: 'Explore Faith, Values, and Meaningful Connections',
    author: 'Admin',
    imageUrl: '/top-read-1.png', // Image path updated
  },
  {
    id: 2,
    category: 'Faith & Lifestyle',
    date: '21, July',
    title: '5 Signs of a Meaningful Relationship',
    description: 'Explore Faith, Values, and Meaningful Connections',
    author: 'Admin',
    imageUrl: '/top-read-2.png', // Image path updated
  },
  {
    id: 3,
    category: 'Faith & Lifestyle',
    date: '21, July',
    title: 'Why Serving Together Builds Stronger Bonds?',
    description: 'Explore Faith, Values, and Meaningful Connections',
    author: 'Admin',
    imageUrl: '/top-read-3.png', // Image path updated
  },
  {
    id: 4,
    category: 'Faith & Lifestyle',
    date: '21, July',
    title: 'Explore Faith, Values, and Meaningful Connections',
    description: 'Explore Faith, Values, and Meaningful Connections',
    author: 'Admin',
    imageUrl: '/top-read-4.png', // Image path updated
  },
];

const TopReads: React.FC = () => {
  return (
    <section className="my-16 py-12 relative rounded-3xl overflow-hidden">
       {/* Background Gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-purple-50/60 via-rose-50/60 to-white"></div>

      <div className="px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 relative inline-block">
            Top <span className="text-[#87117c]">Reads</span>
            <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-[#87117c] rounded-full"></span>
          </h2>
          <button className="bg-rose-50 text-[#87117c] font-semibold py-2 px-6 border border-[#87117c] rounded-full hover:bg-[#87117c]/10 transition-all duration-300">
            See All
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {topReadsData.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
        {/* Pagination Dots */}
        <div className="flex justify-center items-center mt-10 space-x-2.5">
          <span className="block w-2.5 h-2.5 bg-[#87117c] rounded-full cursor-pointer"></span>
          <span className="block w-2.5 h-2.5 bg-[#87117c]/40 rounded-full cursor-pointer"></span>
          <span className="block w-2.5 h-2.5 bg-[#87117c]/40 rounded-full cursor-pointer"></span>
        </div>
      </div>
    </section>
  );
};

export default TopReads;