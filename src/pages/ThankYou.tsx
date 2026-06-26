import React from 'react';
import { Link } from 'react-router-dom';

const ThankYou = () => {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-green-500">Thank You 🎉</h1>
        <p className="mt-3 text-gray-400">Your order has been placed successfully</p>

        <Link
          to="/shop"
          className="mt-5 inline-block bg-yellow-500 text-black px-5 py-2 rounded"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default ThankYou;