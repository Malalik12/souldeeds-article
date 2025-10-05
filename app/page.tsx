
import React from 'react';
import Header from '@/components/Header';
import FeaturedArticle from '@/components/FeaturedArticle';
import TopReads from '@/components/TopReads';
import LatestArticles from '@/components/LatestArticles';
import Newsletter from '@/components/Newsletter';
import AppDownload from '@/components/AppDownload';

const HomePage: React.FC = () => {
  return (
    <div className="bg-white min-h-screen font-sans">
      <Header />
      <main className="pt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <FeaturedArticle />
          <TopReads />
          <LatestArticles />
        </div>
        <Newsletter />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AppDownload />
        </div>
      </main>
      
    </div>
  );
};

export default HomePage;
