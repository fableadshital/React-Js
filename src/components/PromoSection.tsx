import img2 from '../assets/img2.png';
import { Link } from 'react-router-dom';


const PromoSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex flex-col md:flex-row bg-white shadow-lg overflow-hidden rounded-2xl">

        {/* Left Content */}
        <div className="flex-1 p-10 md:p-16 flex flex-col justify-center items-center text-center bg-gradient-to-b from-stone-50 to-white">

          <p className="text-xs tracking-[0.3em] text-stone-500 uppercase mb-3">
            New Winter Drop 2026
          </p>

          <h2 className="text-3xl md:text-4xl font-serif text-stone-900 uppercase tracking-widest leading-snug mb-4">
            Luxury Winter <br /> Fashion Collection
          </h2>

          <p className="text-sm text-stone-500 max-w-sm mb-8 leading-relaxed">
            Discover premium jackets, coats, and winter essentials designed for comfort and elegance.
            Upgrade your wardrobe with timeless fashion pieces.
          </p>

        </div>

        {/* Right Image */}
        <div className="flex-1 h-[450px]">
          <img
            src={img2}
            alt="Winter fashion collection"
            className="w-full h-full object-cover"
          />
        </div>

      </div>
    </section>
  );
};

export default PromoSection;