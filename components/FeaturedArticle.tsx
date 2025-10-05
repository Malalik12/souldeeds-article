import React from 'react';

const FeaturedArticle: React.FC = () => {
  return (
    <section className="my-12">
      {/* Added ml-4 for left spacing on the heading */}
      <h2 className="text-3xl font-bold text-gray-800 mb-6 relative inline-block ml-4">
        Featured <span className="text-[#87117c]">Article</span>
        <span className="absolute -bottom-2 left-0 w-20 h-1 bg-[#87117c] rounded-full"></span>
      </h2>
      {/* Increased max-height slightly and made it responsive */}
      <div className="mt-6 rounded-2xl overflow-hidden shadow-lg group max-h-[440px] sm:max-h-[540px] lg:max-h-[640px] mx-4">
        <img
          src="/feature-article.png" // You can replace this with your image path
          alt="Featured article"
          // Changed h-auto to h-full to fill the container with the new max-height
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    </section>
  );
};

export default FeaturedArticle;
