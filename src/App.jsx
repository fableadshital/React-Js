import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import LoadingScreen from './components/LoadingScreen';
import ShopPage from './pages/Shop';
import AboutPage from './pages/about';
import ContactPage from './pages/contactUs';
import Profile from './pages/Profile';
import Wishlist from './pages/Wishlist';
 import checkout from './pages/CheckOut';
 import OrderHistory from './pages/OrderHistory';
 import ThankYouPage from './pages/ThankYou';
 import PaymentSuccess from './pages/paymentSuccess';
// import Logout from './pages/Logout';

// Import Components
const Navbar=React.lazy(()=> import("../src/components/navbar"))
const LandingPage=React.lazy(()=> import("../src/pages/LandingPage"))
const AuthPage=React.lazy(()=> import("../src/pages/AuthPage"))
const ProductDetail=React.lazy(()=> import("../src/components/ProductDetail"))
const CartPage=React.lazy(()=> import("../src/pages/Cart"))
const CheckoutPage=React.lazy(()=> import("../src/pages/CheckOut"))
const profilePage=React.lazy(()=> import("../src/pages/Profile"))
const orderHistoryPage=React.lazy(()=> import("../src/pages/OrderHistory"))
const thankYouPage=React.lazy(()=> import("../src/pages/ThankYou"))
const paymentSuccessPage=React.lazy(()=> import("../src/pages/paymentSuccess"))

// const checkoutPage=React.lazy(()=> import("../src/pages/CheckOut"))
//  const Wishlist=React.lazy(()=> import("../src/pages/Wishlist"))
//  const logout=React.lazy(()=> import("../src/pages/Logout"))


function App() {
  const { isLoggedIn, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  return (
    <Router>
      <div className="min-h-screen bg-[#F9F8F6] text-stone-800 font-sans selection:bg-stone-200">
        <Navbar />

      <Suspense fallback={<LoadingScreen/>}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/profile" element={<Profile />} />
           <Route path="/Wishlist" element={<Wishlist />} />
           <Route path="/order-history" element={<OrderHistory />} />
            <Route path="/thank-you" element={<ThankYouPage />} />
            <Route path="/payment-success" element={<PaymentSuccess />} />
           {/* <Route path="/logout" element={<Logout />} /> */}
           {/* <Route path="/checkout" element={<CheckoutPage />} /> */}


          <Route
            path="/login"
            element={!isLoggedIn ? <AuthPage type="login" /> : <Navigate to="/" />}
          />
          <Route
            path="/signup"
            element={!isLoggedIn ? <AuthPage type="signup" /> : <Navigate to="/" />}
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    </Suspense>


      </div>
    </Router>
  );
};

export default App
