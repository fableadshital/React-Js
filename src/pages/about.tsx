

import React from 'react';

import img1 from '../assets/img1.png';
import img2 from '../assets/img2.png';
import img3 from '../assets/img3.png';
import img4 from '../assets/img4.png';
import img5 from '../assets/img5.png';
import img6 from '../assets/img6.png';
import img7 from '../assets/img7.png';
import img8 from '../assets/img8.png';

import Newsletter from '../components/Newsletter';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#FAFAF8] pt-28">

      {/* HERO */}
      <div className="max-w-5xl mx-auto text-center px-6 mb-20">
        <h1 className="text-5xl font-serif uppercase tracking-[0.3em] text-stone-900">
          Our Fashion Story
        </h1>
        <p className="mt-6 text-sm text-stone-500 uppercase tracking-widest">
          Modern clothing designed for comfort, confidence & everyday style
        </p>
      </div>

      {/* HERO CLOTHING IMAGE */}
      <div className="max-w-6xl mx-auto px-6 mb-24">
        <img
          src={img1}
          className="w-full h-[520px] object-cover rounded-2xl shadow-lg"
        />
      </div>

      {/* BRAND INTRO */}
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center mb-28">

        <img src={img2} className="rounded-2xl h-[420px] w-full object-cover" />

        <div>
          <h2 className="text-3xl font-serif uppercase tracking-widest mb-6">
            Who We Are
          </h2>
          <p className="text-sm text-stone-500 leading-loose">
            We create modern clothing that blends style, comfort, and simplicity.
            Every outfit is designed to make you look confident in everyday life.
          </p>
        </div>

      </div>

      {/* CLOTHING GRID */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-4 mb-28">

        <img src={img3} className="h-[320px] w-full object-cover rounded-xl hover:scale-105 transition" />
        <img src={img4} className="h-[320px] w-full object-cover rounded-xl hover:scale-105 transition" />
        <img src={img5} className="h-[320px] w-full object-cover rounded-xl hover:scale-105 transition" />
        <img src={img6} className="h-[320px] w-full object-cover rounded-xl hover:scale-105 transition" />

      </div>

      {/* TEXT SECTION */}
      <div className="text-center max-w-4xl mx-auto px-6 mb-28">
        <h2 className="text-2xl font-serif uppercase tracking-[0.2em] mb-6">
          Designed for Everyday Wear
        </h2>
        <p className="text-sm text-stone-500 leading-loose">
          Our clothing is made for real life — comfortable fits, premium fabrics,
          and timeless designs that suit every occasion.
        </p>
      </div>

      {/* SPLIT SECTIONS */}
      <div className="max-w-6xl mx-auto px-6 space-y-24 mb-28">

        <div className="grid md:grid-cols-2 gap-10 items-center">
          <img src={img7} className="rounded-2xl h-[420px] object-cover w-full" />
          <div>
            <h3 className="text-2xl font-serif mb-4">Minimal Fashion</h3>
            <p className="text-sm text-stone-500 leading-loose">
              Clean cuts, neutral tones, and effortless silhouettes for modern style.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-2xl font-serif mb-4">Premium Comfort</h3>
            <p className="text-sm text-stone-500 leading-loose">
              Soft fabrics and perfect stitching designed for long-lasting wear.
            </p>
          </div>
          <img src={img8} className="rounded-2xl h-[420px] object-cover w-full" />
        </div>

      </div>

      {/* FINAL BANNER */}
      <div className="relative mb-20">
        <img src={img1} className="w-full h-[450px] object-cover" />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h2 className="text-white text-4xl md:text-5xl font-serif uppercase tracking-[0.3em] text-center">
            Dress With Confidence
          </h2>
        </div>
      </div>

      {/* NEWSLETTER */}
      <div className="border-t">
        <Newsletter />
      </div>

    </div>
  );
};

export default AboutPage;