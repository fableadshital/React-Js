import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Heart } from 'lucide-react';

const Wishlist: React.FC = () => {

    const [items, setItems] = useState<any[]>([]);

    // LOAD DATA
    useEffect(() => {
        const data = JSON.parse(localStorage.getItem('wishlist') || '[]');
        setItems(data);
    }, []);

    // REMOVE ITEM
    const removeItem = (id: any) => {

        const updated = items.filter((item: any) => item.id !== id);

        setItems(updated);

        localStorage.setItem('wishlist', JSON.stringify(updated));
    };

    return (
        <div className="min-h-screen bg-black text-white pt-24 px-6">

            <div className="max-w-5xl mx-auto">

                {/* HEADER */}
                <h1 className="text-3xl font-bold flex items-center gap-2 mb-6">
                    <Heart className="text-red-500" />
                    My Wishlist
                </h1>

                {/* EMPTY STATE */}
                {items.length === 0 ? (

                    <div className="text-center mt-20 text-gray-400">
                        <p>No items in wishlist.</p>

                        <Link
                            to="/shop"
                            className="inline-block mt-4 bg-yellow-500 text-black px-5 py-2 rounded-md hover:bg-yellow-400 transition"
                        >
                            Go Shopping
                        </Link>
                    </div>

                ) : (

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

                        {items.map((item: any) => (

                            <div
                                key={item.id}
                                className="bg-zinc-900 rounded-xl p-4 shadow-md hover:shadow-lg transition"
                            >

                                {/* IMAGE */}
                                <img
                                    src={item.img}
                                    alt={item.name}
                                    className="w-full h-40 object-cover rounded-md"
                                />

                                {/* INFO */}
                                <div className="mt-3">
                                    <h2 className="text-lg font-semibold">
                                        {item.name}
                                    </h2>

                                    <p className="text-gray-400 text-sm">
                                        ₹{item.price}
                                    </p>
                                </div>

                                {/* ACTIONS */}
                                <div className="flex justify-between items-center mt-4">

                                    <Link
                                        to={`/product/${item.id}`}
                                        className="text-xs bg-yellow-500 text-black px-3 py-1 rounded-md hover:bg-yellow-400 transition"
                                    >
                                        View Product
                                    </Link>

                                    <button
                                        onClick={() => removeItem(item.id)}
                                        className="text-red-500 hover:text-red-400"
                                    >
                                        <Trash2 size={18} />
                                    </button>

                                </div>

                            </div>
                        ))}

                    </div>
                )}
            </div>
        </div>
    );
};

export default Wishlist;