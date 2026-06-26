 import React, { Suspense } from 'react';
 import { BEST_SELLERS, NEW_ARRIVALS } from '../data/products';


const Hero = React.lazy(() => import("../components/Hero"))
 const Categories = React.lazy(() => import("../components/Categories"))
 const HistorySection = React.lazy(() => import("../components/HistorySection"))
 const ProductSection = React.lazy(() => import("../components/ProductGrid"))
const BlogSection = React.lazy(() => import("../components/BlogSection"))
const Footer = React.lazy(() => import("../components/Footer"))
const PromoSection = React.lazy(() => import("../components/PromoSection"))

const LandingPage: React.FC = () => {
 return (
  <Suspense fallback={<div>Loading Chart...</div>}>
      <div className="bg-[#F9F8F6] pt-20">
        <Hero />
       <Categories />
        <PromoSection />
       <ProductSection title="our collection" products={BEST_SELLERS} />
       <HistorySection />
       <ProductSection title=" New Arrivals" products={NEW_ARRIVALS} />
       <BlogSection />

       <Footer />
     </div>
   </Suspense>
  );
};
 export default LandingPage;

