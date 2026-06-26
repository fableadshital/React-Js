import { categories } from "../data/products";
import { Link } from "react-router-dom";

const Categories = () => (
  <section className="max-w-7xl mx-auto px-6 py-10">

    {/* Heading */}
    <div className="text-center mb-14">
      <p className="text-sm tracking-[0.4em] uppercase text-stone-500 mb-3">
        Shop by Category
      </p>

      <h2 className="text-4xl font-serif text-stone-800">
        Trending Collections
      </h2>
    </div>

    {/* Categories Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
      {categories.map((cat) => (
        <div
          key={cat.id}
          className="group relative overflow-hidden rounded-3xl cursor-pointer"
        >

          {/* Image */}
          <div className="h-[420px] overflow-hidden">
            <img
              src={cat.img}
              alt={cat.name}
              className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
            />
          </div>

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition duration-500"></div>

          {/* Content */}
          <div className="absolute bottom-0 left-0 w-full p-6 text-white">
            <p className="text-[11px] uppercase tracking-[0.3em] mb-2">
              New Arrival
            </p>

            <h3 className="text-2xl font-serif">
              {cat.name}
            </h3>

            {/* <button className="mt-4 border border-white px-5 py-2 text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black transition duration-300">
              Shop Now
            </button> */}

             <Link
              to="/shop"
              className="inline-block mt-4 border border-white px-5 py-2 text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black transition duration-300"
            >
              Shop Now
            </Link>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Categories;