import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../app/store";

const OrderHistory = () => {

  // LOGIN USER
  const user = useSelector(
    (state: RootState) => state.auth.user
  );

  // USER EMAIL
  const userEmail = user?.email;

  // USER ORDERS
  const orders = useSelector((state: RootState) =>
    userEmail
      ? state.order.ordersByUser[userEmail] || []
      : []
  );

  return (

    <div className="max-w-6xl mx-auto px-6 py-16">

      <h1 className="text-3xl font-bold mt-8 ">
        Orders History
      </h1>


      {/* NO ORDERS */}
      {orders.length === 0 && (
        <h2 className="text-gray-500 ">
          No Orders Found
        </h2>
      )}

      {/* ORDERS */}
      {orders.map((order: any, index: number) => (

        <div
          key={index}
          className="border rounded-xl p-6 mb-8"
        >

          {/* TOP */}
          <div className="flex justify-between items-center mb-6">

            <div>
              <h2 className="text-xl font-bold">
                Order #{index + 1}
              </h2>

              <p className="text-sm text-gray-500">
                {order.date}
              </p>
            </div>

            <h3 className="text-lg font-bold">
              ₹{order.total}
            </h3>

          </div>

          {/* PRODUCTS */}
          <div className="space-y-5">

            {order.items.map((item: any) => (

              <div
                key={item.id}
                className="flex items-center gap-5 border-b pb-4"
              >

                {/* IMAGE */}
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-24 h-24 object-cover border rounded-lg"
                />

                {/* DETAILS */}
                <div>

                  <h3 className="font-bold">
                    {item.name}
                  </h3>

                  <p className="text-gray-500">
                    Quantity : {item.quantity}
                  </p>

                  <p className="font-semibold">
                    ₹{item.price}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      ))}

    </div>

  );
};

export default OrderHistory;