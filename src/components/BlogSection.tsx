import img1 from "../assets/img1.png";

const BlogSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">

      {/* Heading */}
      <div className="text-center mb-16">
        <p className="text-xs uppercase tracking-[0.3em] text-stone-400">
          Fashion Insights
        </p>
        <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mt-3">
          Our Blog
        </h2>
        <div className="w-20 h-[2px] bg-stone-800 mx-auto mt-5"></div>
      </div>

      {/* Card */}
      <div className="grid md:grid-cols-2 bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition duration-300">

        {/* Image */}
        <div className="overflow-hidden">
          <img
            src={img1}
            alt="Fashion Outfit"
            className="w-full h-[420px] object-cover hover:scale-105 transition duration-500"
          />
        </div>

        {/* Content */}
        <div className="p-10 md:p-16 flex flex-col justify-center bg-[#fafafa]">

          <span className="text-[11px] uppercase tracking-[0.25em] text-stone-500">
            New Collection
          </span>

          <h3 className="text-3xl font-serif text-stone-900 mt-4 leading-snug">
            Elevate Your Style with Modern Fashion Trends
          </h3>

          <p className="text-sm text-stone-600 mt-6 leading-relaxed">
            Explore the latest clothing trends that define confidence and comfort.
            From casual wear to premium outfits, discover styles that match your personality.
          </p>


        </div>

      </div>
    </section>
  );
};

export default BlogSection;