
// import React from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { RootState } from "../app/store";
// import { ShoppingBag } from "lucide-react";
// import { Link, useNavigate } from "react-router-dom";
// import { placeOrder } from "../features/orderSlice";

// const CheckoutPage: React.FC = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   // FORM STATE
//   const [formData, setFormData] = React.useState({
//     firstName: "",
//     lastName: "",
//     address: "",
//     city: "",
//     state: "",
//     zip: "",
//     phone: "",
//   });

//   // AUTH STATE
//   const { isLoggedIn, user } = useSelector(
//     (state: RootState) => state.auth
//   );

//   const { cartsByUser } = useSelector(
//     (state: RootState) => state.cart
//   );

//   const userEmail = user?.email;

//   const items =
//     isLoggedIn && userEmail ? cartsByUser[userEmail] || [] : [];

//   const subtotal = items.reduce(
//     (acc, item) => acc + item.price * item.quantity,
//     0
//   );

//   // 🟡 COD ORDER
//   const handlePurchase = (e: React.MouseEvent<HTMLButtonElement>) => {
//     e.preventDefault();

//     const {
//       firstName,
//       lastName,
//       address,
//       city,
//       state,
//       zip,
//       phone,
//     } = formData;

//     if (
//       !firstName.trim() ||
//       !lastName.trim() ||
//       !address.trim() ||
//       !city.trim() ||
//       !state.trim() ||
//       !zip.trim() ||
//       !phone.trim()
//     ) {
//       alert("Please fill all information");
//       return;
//     }

//     dispatch(
//       placeOrder({
//         userId: userEmail,
//         order: {
//           items,
//           total: subtotal,
//           date: new Date().toLocaleDateString(),
//         },
//       })
//     );

//     navigate("/thank-you");
//   };

//   // 🟢 ONLINE PAYMENT (RAZORPAY)
//   const payWithRazorpay = () => {
//     const options = {
//       key: "rzp_test_SxQwUiyDrfhj7h",
//       amount: subtotal * 100,
//       currency: "INR",
//       name: "My Shop",
//       description: "Order Payment",

//       handler: function (response) {
//         // alert("Payment Successful 🎉");
//         console.log(response);

//         dispatch(
//            placeOrder({
//             userId: userEmail,
//              order: {
//               items,
//               total: subtotal,
//               date: new Date().toLocaleDateString(),
//             },
//           })
//        );



//         // ✅ PAYMENT SUCCESS PAGE
//         navigate("/payment-success", { replace: true });
//       },
//     };

//     const rzp = new (window as any).Razorpay(options);
//     rzp.open();
//   };

//   // LOGIN CHECK
//   if (!isLoggedIn) {
//     return (
//       <div className="max-w-7xl mx-auto px-6 py-40 text-center">
//         <ShoppingBag className="mx-auto mb-6 text-stone-300" size={48} />

//         <h2 className="text-2xl font-serif uppercase tracking-widest text-stone-800">
//           Please Sign In
//         </h2>

//         <p className="mt-4 text-sm text-stone-500 mb-8">
//           You must be logged in to complete a purchase.
//         </p>

//         <Link
//           to="/login"
//           className="bg-stone-800 text-white px-8 py-3 text-xs uppercase tracking-widest hover:bg-stone-700 transition"
//         >
//           Go to Login
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16">
//       {/* LEFT FORM */}
//       <div>
//         <h2 className="text-xl font-serif uppercase tracking-widest mb-8">
//           Shipping Address
//         </h2>

//         <form className="space-y-4">
//           <input
//             placeholder="First Name"
//             value={formData.firstName}
//             required

//             onChange={(e) =>
//               setFormData({ ...formData, firstName: e.target.value })
//             }
//             className="w-full border p-3 text-xs"
//           />

//           <input
//             placeholder="Last Name"
//             value={formData.lastName}
//             required

//             onChange={(e) =>
//               setFormData({ ...formData, lastName: e.target.value })
//             }
//             className="w-full border p-3 text-xs"
//           />

//           <input
//             placeholder="Address"
//             value={formData.address}
//             required

//             onChange={(e) =>
//               setFormData({ ...formData, address: e.target.value })
//             }
//             className="w-full border p-3 text-xs"
//           />

//           <input
//             placeholder="City"
//             value={formData.city}
//             required

//             onChange={(e) =>
//               setFormData({ ...formData, city: e.target.value })
//             }
//             className="w-full border p-3 text-xs"
//           />

//           <input
//             placeholder="State"
//             value={formData.state}
//             required

//             onChange={(e) =>
//               setFormData({ ...formData, state: e.target.value })
//             }
//             className="w-full border p-3 text-xs"
//           />

//           <input
//             placeholder="ZIP"
//             value={formData.zip}
//             required
//             onChange={(e) =>
//               setFormData({ ...formData, zip: e.target.value })
//             }
//             className="w-full border p-3 text-xs"
//           />

//           <input
//             placeholder="Phone"
//             value={formData.phone}
//             required
//             onChange={(e) =>
//               setFormData({ ...formData, phone: e.target.value })
//             }
//             className="w-full border p-3 text-xs"
//           />
//         </form>
//       </div>

//       {/* RIGHT ORDER */}
//       <div className="bg-stone-50 p-8 h-fit">
//         <h2 className="text-lg font-serif uppercase tracking-widest mb-6 border-b pb-4">
//           Your Order
//         </h2>

//         {items.map((item) => (
//   <div
//     key={item.id}
//     className="flex justify-between items-center text-xs mb-4"
//   >
//     {/* LEFT SIDE */}
//     <div className="flex items-center gap-4">

//       {/* IMAGE */}
//       <div className="relative">
//         <img
//           src={item.img}
//           alt={item.name}
//           className="w-12 h-12 object-cover border"
//           onError={(e) => {
//             e.currentTarget.src =
//               "https://via.placeholder.com/50";
//           }}
//         />

//         {/* QTY */}
//         <span className="absolute -top-2 -right-2 bg-stone-500 text-white w-4 h-4 rounded-full flex items-center justify-center text-[8px]">
//           {item.quantity}
//         </span>
//       </div>

//       {/* NAME */}
//       <span className="font-bold uppercase">
//         {item.name}
//       </span>
//     </div>

//     {/* PRICE */}
//     <span>
//       ₹{(item.price * item.quantity).toFixed(2)}
//     </span>
//   </div>
// ))}

//       <div className="border-t pt-4 font-bold">
//           Total: ₹{subtotal.toFixed(2)}
//         </div>

//         {/* COD */}
//         <button
//           type="button"
//           onClick={handlePurchase}
//           className="w-full bg-stone-800 text-white py-4 mt-6 text-xs uppercase"
//         >
//           Complete Purchase (COD)
//         </button>

//         {/* ONLINE PAYMENT */}
//         <button
//           type="button"
//           onClick={payWithRazorpay}
//           className="w-full bg-green-600 text-white py-4 mt-4 text-xs uppercase"
//         >
//           Pay Now
//         </button>
//       </div>
//     </div>
//   );
// };

// export default CheckoutPage;


import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../app/store";
import { ShoppingBag } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { placeOrder } from "../features/orderSlice";

const CheckoutPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = React.useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    phone: "",
  });

  const { isLoggedIn, user } = useSelector((state: RootState) => state.auth);
  const { cartsByUser } = useSelector((state: RootState) => state.cart);

  const userEmail = user?.email;

  const items = React.useMemo(() => {
    if (!isLoggedIn || !userEmail) return [];
    return cartsByUser?.[userEmail] ?? [];
  }, [isLoggedIn, userEmail, cartsByUser]);

  const subtotal = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const validateForm = () => {
    const { firstName, lastName, address, city, state, zip, phone } = formData;

    if (!firstName || !lastName || !address || !city || !state || !zip || !phone) {
      alert("Please fill all details");
      return false;
    }

    if (phone.length !== 10) {
      alert("Phone number must be 10 digits");
      return false;
    }

    if (items.length === 0) {
      alert("Your cart is empty");
      return false;
    }

    return true;
  };

  const createOrderData = () => {
    return {
      items,
      total: subtotal,
      date: new Date().toLocaleDateString(),
      customer: {
        name: formData.firstName + " " + formData.lastName,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        zip: formData.zip,
        phone: formData.phone,
        email: userEmail,
      },
    };
  };

  const handlePurchase = () => {
    if (!validateForm()) return;

    dispatch(
      placeOrder({
        userId: userEmail,
        order: createOrderData(),
      })
    );

    navigate("/payment-success");
  };

  const payWithRazorpay = () => {
    if (!validateForm()) return;

    const options = {
      key: "rzp_test_SxQwUiyDrfhj7h",
      amount: subtotal * 100,
      currency: "INR",
      name: "My Shop",
      description: "Order Payment",

      handler: function () {
        dispatch(
          placeOrder({
            userId: userEmail,
            order: createOrderData(),
          })
        );

        navigate("/payment-success", { replace: true });
      },
    };

    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  };

  if (!isLoggedIn) {
    return (
      <div className="text-center py-40">
        <ShoppingBag className="mx-auto mb-4" />
        <p>Please login first</p>
        <Link to="/login">Go Login</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16">
      <div>
        <h2 className="text-xl mb-6">Shipping Details</h2>

        <input
          placeholder="First Name"
          className="input"
          value={formData.firstName}
          onChange={(e) =>
            setFormData({ ...formData, firstName: e.target.value })
          }
        />

        <input
          placeholder="Last Name"
          className="input"
          value={formData.lastName}
          onChange={(e) =>
            setFormData({ ...formData, lastName: e.target.value })
          }
        />

        <input
          placeholder="Address"
          className="input"
          value={formData.address}
          onChange={(e) =>
            setFormData({ ...formData, address: e.target.value })
          }
        />

        <input
          placeholder="City"
          className="input"
          value={formData.city}
          onChange={(e) =>
            setFormData({ ...formData, city: e.target.value })
          }
        />

        <input
          placeholder="State"
          className="input"
          value={formData.state}
          onChange={(e) =>
            setFormData({ ...formData, state: e.target.value })
          }
        />

        <input
          placeholder="ZIP"
          className="input"
          value={formData.zip}
          onChange={(e) =>
            setFormData({
              ...formData,
              zip: e.target.value.replace(/\D/g, ""),
            })
          }
        />

        <input
          placeholder="Phone"
          className="input"
          maxLength={10}
          value={formData.phone}
          onChange={(e) =>
            setFormData({
              ...formData,
              phone: e.target.value.replace(/\D/g, ""),
            })
          }
        />
      </div>

      <div className="bg-gray-50 p-6">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between mb-3">
            <span>
              {item.name} x {item.quantity}
            </span>
            <span>₹{item.price * item.quantity}</span>
          </div>
        ))}

        <hr />

        <h3 className="font-bold mt-4">Total: ₹{subtotal}</h3>

        <button
          type="button"
          onClick={handlePurchase}
          className="w-full bg-black text-white py-3 mt-6"
        >
          Complete Purchase (COD)
        </button>

        <button
          type="button"
          onClick={payWithRazorpay}
          className="w-full bg-green-600 text-white py-3 mt-3"
        >
          Pay Now
        </button>
      </div>
    </div>
  );
};

export default CheckoutPage;