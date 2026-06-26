import React from 'react';
import { useParams } from 'react-router-dom';
import { ALL_PRODUCTS } from '../data/products';
import {useNavigate} from 'react-router-dom';

import {
  addToCart,
  incrementQuantity,
  decrementQuantity
} from '../features/cartSlice';

// import { increaseNavbarCount } from '../features/navbarSlice';

import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../app/store';

import { FaShoppingCart } from "react-icons/fa";



const ProductDetail: React.FC = () => {

  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const product = ALL_PRODUCTS.find(
    (p) => p.id === Number(id)
  );

  const { user } = useSelector(
    (state: RootState) => state.auth
  );

  const userEmail = user?.email;

  // CART ITEMS
  const cartItems = useSelector((state: RootState) =>
    userEmail
      ? state.cart.cartsByUser[userEmail] || []
      : []
  );

  const currentProduct = cartItems.find(
    (item: any) => item.id === product?.id
  );

  const productCount = currentProduct?.quantity || 0;

  if (!product) {
    return (
      <div className="pt-40 text-center text-gray-500">
        Product not found
      </div>
    );
  }

  const handleAddToCart = () => {
  if (!userEmail) {
    alert("Please login first");
    return;
  }

  dispatch(
    addToCart({
      item: {
        id: product.id,
        name: product.name,
        price: product.price,
        img: product.img,
      },
      userId: userEmail,
    })
  );
 navigate("/cart");
};

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">

      <div className="grid md:grid-cols-2 gap-12 items-center">

        {/* IMAGE */}
        <div className="bg-white shadow rounded-2xl p-8">
          <img
            src={product.img}
            alt={product.name}
            className="w-full h-[450px] object-contain"
          />
        </div>

        {/* DETAILS */}
        <div className="space-y-5">

          <h1 className="text-3xl font-bold">
            {product.name}
          </h1>

          <p className="text-xl font-semibold">
            ₹{product.price}
          </p>

          <p className="text-gray-500">
            {product.desc}
          </p>

          {/* BUTTONS */}
          <div className="flex items-center gap-5 mt-6">

            {/* ADD TO CART */}
            <button
              onClick={handleAddToCart}
              className="flex items-center justify-center gap-3 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
            >
              <div className="relative">
                <FaShoppingCart className="text-xl" />

                {productCount > 0 && (
                  <span className="absolute -top-2 -right-3 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                    {productCount}
                  </span>
                )}
              </div>

              Add to Cart
            </button>

            {/* + / - BUTTONS */}
            {productCount > 0 && (
              <div className="flex items-center gap-4 px-4 py-2">

                <button
                  onClick={() =>
                    dispatch(
                      decrementQuantity({
                        id: product.id,
                        userId: userEmail!,
                      })
                    )
                  }
                  className="w-10 h-10 border border-black text-black rounded-full text-xl flex items-center justify-center"
                >
                  -
                </button>

                <span className="text-xl font-bold">
                  {productCount}
                </span>

                <button
                  onClick={() =>
                    dispatch(
                      incrementQuantity({
                        id: product.id,
                        userId: userEmail!,
                      })
                    )
                  }
                  className="w-10 h-10 border border-black text-black rounded-full text-xl flex items-center justify-center"
                >
                  +
                </button>

              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
};

export default ProductDetail;