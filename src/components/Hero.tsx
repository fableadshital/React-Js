import React from "react";
import h1Image from '../assets/img1.png';
import { Link } from "react-router-dom";

const Hero = () => (
  <section className="relative w-full h-[600px] flex items-center overflow-hidden">
    <img src={h1Image} className="absolute inset-0 w-full h-full object-cover" alt="Hero" />

   <div className="relative z-10 ml-6 md:ml-20 bg-white/90 backdrop-blur-md p-8 md:p-10 text-center max-w-sm rounded-2xl shadow-2xl border border-gray-200">

  <p className="text-[11px] uppercase tracking-[0.3em] text-gray-500 mb-3">
    New Fashion Collection 2026
  </p>

  <h2 className="text-4xl md:text-5xl font-bold text-stone-900 leading-tight mb-4">
    Elevate Your Style
  </h2>

  <p className="text-sm text-gray-600 leading-6 mb-7">
    Discover premium fashion pieces crafted for comfort, confidence, and modern everyday wear.
  </p>
<Link to="/shop">
  <button className="bg-black text-white px-8 py-3 rounded-full text-xs uppercase tracking-[0.2em] font-semibold hover:bg-stone-800 transition-all duration-300 cursor-pointer">
    Shop Collection
  </button>
</Link>

</div>
  </section>
);

export default Hero;