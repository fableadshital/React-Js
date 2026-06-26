
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../app/store';
import { logout } from '../features/authSlice';
import { LogOut, Menu, ShoppingBagIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
    const dispatch = useDispatch();
    const [openMenu, setOpenMenu] = useState(false);

    // Access auth state
    const { isLoggedIn, user } = useSelector((state: RootState) => state.auth);

    // Access cart state
    const { cartsByUser } = useSelector((state: RootState) => state.cart);

    // User-specific cart
    const userEmail = user?.email;
    const userItems =
        isLoggedIn && userEmail ? cartsByUser[userEmail] || [] : [];

    const totalQuantity = userItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <nav className="fixed top-0 w-full z-50 bg-black backdrop-blur-md border-b border-stone-200">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

                {/* Logo */}
                <Link to="/">
                    <h1 className="text-2xl font-serif tracking-widest text-white cursor-pointer">
                        Nexora
                    </h1>
                </Link>

                {/* Navigation */}
                <div className="hidden md:flex space-x-10 text-sm uppercase tracking-widest text-white">
                    <Link to="/" className="hover:text-yellow-400 transition">Home</Link>
                    <Link to="/shop" className="hover:text-yellow-400 transition">Shop</Link>
                    <Link to="/about" className="hover:text-yellow-400 transition">About Us</Link>
                    <Link to="/contact" className="hover:text-yellow-400 transition">Contact Us</Link>
                </div>

                {/* Right Section */}
                <div className="flex items-center space-x-6 relative">

                    {/* Cart */}
                    <div className="relative">
                        <Link to="/cart" className="relative block">
                            <ShoppingBagIcon className="w-6 h-6 text-white" />
                            {totalQuantity > 0 && (
                                <span className="absolute -top-1 -right-1 bg-black text-white text-[8px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                                    {totalQuantity}
                                </span>
                            )}
                        </Link>
                    </div>

                    {/* Profile Dropdown */}
                    {isLoggedIn && (
                        <div className="relative">
                            <button
                                onClick={() => setOpenMenu(!openMenu)}
                                className="text-white text-sm uppercase tracking-widest hover:text-yellow-400 transition"
                            >
                                Profile
                            </button>

                            {/* Dropdown */}
                            {openMenu && (
                                <div className="absolute right-0 mt-3 w-44 bg-white text-black rounded-md shadow-lg z-50 overflow-hidden">

                                    <Link
                                        to="/profile"
                                        className="block px-4 py-2 hover:bg-gray-100 text-sm"
                                        onClick={() => setOpenMenu(false)}
                                    >
                                        Profile
                                    </Link>

                                    <Link
                                        to="/order-history"
                                        className="block px-4 py-2 hover:bg-gray-100 text-sm"
                                        onClick={() => setOpenMenu(false)}
                                    >
                                        Orders History
                                    </Link>

                                    <Link
                                        to="/wishlist"
                                        className="block px-4 py-2 hover:bg-gray-100 text-sm"
                                        onClick={() => setOpenMenu(false)}
                                    >
                                        Wishlist
                                    </Link>

                                    <button
                                        onClick={() => {
                                            dispatch(logout());
                                            setOpenMenu(false);
                                        }}
                                        className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-red-600"
                                    >
                                        <div className="flex items-center space-x-2">
                                            <LogOut size={16} />
                                            <span>Logout</span>
                                        </div>
                                    </button>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Login Button */}
                    {!isLoggedIn && (
                        <Link
                            to="/login"
                            className="bg-stone-800 text-white px-5 py-2 text-xs uppercase tracking-widest hover:bg-stone-700 transition"
                        >
                            Sign In
                        </Link>
                    )}

                    {/* Mobile Menu Icon */}
                    <Menu className="md:hidden text-white cursor-pointer" size={24} />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;