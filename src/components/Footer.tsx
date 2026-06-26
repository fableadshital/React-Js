import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#111111] text-white pt-20 pb-10">

      <div className="max-w-7xl mx-auto px-6">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-16 border-b border-white/10">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-serif mb-5 tracking-wide">
              Nexora
            </h2>

            <p className="text-sm text-stone-400 leading-loose">
              Discover modern fashion collections crafted with elegance,
              comfort, and timeless style for every occasion.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>

            <ul className="space-y-4 text-sm text-stone-400">

  <li>
    <Link to="/" className="hover:text-white cursor-pointer">
      Home
    </Link>
  </li>

  <li>
    <Link to="/shop" className="hover:text-white cursor-pointer">
      Shop
    </Link>
  </li>

  <li>
    <Link to="/collections" className="hover:text-white cursor-pointer">
      Collections
    </Link>
  </li>

  <li>
    <Link to="/about" className="hover:text-white cursor-pointer">
      About Us
    </Link>
  </li>

  <li>
    <Link to="/contact" className="hover:text-white cursor-pointer">
      Contact
    </Link>
  </li>

</ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-6">
              Subscribe Newsletter
            </h3>

            <p className="text-sm text-stone-400 mb-5 leading-loose">
              Get updates about new collections and exclusive offers.
            </p>

            <div className="flex items-center bg-white rounded-full overflow-hidden">
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-5 py-3 text-black outline-none text-sm"
              />

              <button className="bg-black text-white px-5 py-3 hover:bg-stone-800 duration-300">
                Go
              </button>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-stone-500 text-center">
            © 2026 Fashion Store. All Rights Reserved.
          </p>

          <div className="flex gap-6 text-sm text-stone-500">
            <span className="hover:text-white cursor-pointer">Privacy</span>
            <span className="hover:text-white cursor-pointer">Terms</span>
            <span className="hover:text-white cursor-pointer">Support</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;