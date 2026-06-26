// import h6Image from '../assets/h6.png';
// import h7Image from '../assets/h7.png';

// const HistorySection = () => {
//     return (
//         <section className="grid grid-cols-1 md:grid-cols-2">
//             <div className="p-20 flex flex-col justify-center items-center text-center bg-white order-1">
//                 <h2 className="text-xl font-serif uppercase tracking-[0.2em] mb-4 text-stone-800">Made in Viet Nam Since 1450</h2>
//                 <p className="text-xs text-stone-500 max-w-sm mb-6 leading-loose">Lorem ipsum dolor sit amet consectetur adipiscing elit mattis sit phasellus.</p>
//                 <button className="border-b border-stone-800 pb-1 text-[10px] uppercase font-bold tracking-widest cursor-pointer">Learn More</button>
//             </div>
//             <div className="h-[500px] order-2 overflow-hidden">
//                 <img src={h6Image} className="w-full h-full object-cover" />
//             </div>
//             <div className="h-[500px] order-4 md:order-3 overflow-hidden">
//                 <img src={h7Image} className="w-full h-full object-cover" />
//             </div>
//             <div className="p-20 flex flex-col justify-center items-center text-center bg-white order-3 md:order-4">
//                 <h2 className="text-xl font-serif uppercase tracking-[0.2em] mb-4 text-stone-800">Our History</h2>
//                 <p className="text-xs text-stone-500 max-w-sm mb-6 leading-loose">Lorem ipsum dolor sit amet consectetur adipiscing elit mattis sit phasellus.</p>
//                 <button className="border-b border-stone-800 pb-1 text-[10px] uppercase font-bold tracking-widest cursor-pointer">Learn More</button>
//             </div>
//         </section>
//     );
// };
// export default HistorySection


import img11 from '../assets/img11.png';
import img12 from '../assets/img12.png';
import { Link } from 'react-router-dom';

const HistorySection = () => {
  return (
    <section className="bg-[#f8f5f1] py-20">
      <div className="max-w-7xl mx-auto px-6 space-y-20">

        {/* First Block */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">

          <div className="relative group overflow-hidden rounded-3xl shadow-lg">
            <img
              src={img11}
              className="w-full h-[500px] object-cover group-hover:scale-105 duration-500"
              alt="Fashion"
            />
            <div className="absolute inset-0 bg-black/20"></div>
          </div>

          <div className="bg-white p-10 md:p-14 rounded-3xl shadow-lg text-center md:text-left">
            <p className="text-sm uppercase tracking-[0.3em] text-stone-400 mb-4">
              Since 2010
            </p>

            <h2 className="text-4xl font-serif text-stone-800 leading-tight mb-6">
              Crafted Fashion <br /> With Elegance
            </h2>

            <p className="text-stone-500 leading-loose mb-8">
              Discover timeless clothing collections designed with premium fabrics,
              modern trends, and everyday comfort. Every piece is created to make
              you feel stylish and confident.
            </p>

            {/* <button className="bg-stone-900 text-white px-8 py-3 rounded-full text-sm uppercase tracking-widest hover:bg-stone-700 duration-300 cursor-pointer">
              Explore Collection
            </button> */}

            <Link to="/shop">
  <button className="bg-stone-900 text-white px-8 py-3 rounded-full text-sm uppercase tracking-widest hover:bg-stone-700 duration-300 cursor-pointer">
    Explore Collection
  </button>
</Link>
          </div>
        </div>

        {/* Second Block */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">

          <div className="bg-white p-10 md:p-14 rounded-3xl shadow-lg text-center md:text-left order-2 md:order-1">
            <p className="text-sm uppercase tracking-[0.3em] text-stone-400 mb-4">
              Our Story
            </p>

            <h2 className="text-4xl font-serif text-stone-800 leading-tight mb-6">
              Inspired By Modern <br /> Minimal Style
            </h2>

            <p className="text-stone-500 leading-loose mb-8">
              We blend simplicity with luxury to create fashion that fits every
              occasion. From casual essentials to statement outfits, our designs
              celebrate individuality and confidence.
            </p>
<Link to="/shop">
            <button className="border border-stone-900 px-8 py-3 rounded-full text-sm uppercase tracking-widest hover:bg-stone-900 hover:text-white duration-300 cursor-pointer">
              Learn More
            </button>
            </Link>
          </div>

          <div className="relative group overflow-hidden rounded-3xl shadow-lg order-1 md:order-2">
            <img
              src={img12}
              className="w-full h-[500px] object-cover group-hover:scale-105 duration-500"
              alt="Style"
            />
            <div className="absolute inset-0 bg-black/20"></div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HistorySection;