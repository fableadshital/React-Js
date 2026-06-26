import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/authSlice';
import cartReduceer from '../features/cartSlice'
import orderReducer from "../features/orderSlice";
import navbarReducer from "../features/navbarSlice";
// import wishlistReducer from '../features/wishlistSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReduceer,
    order: orderReducer,
    navbar: navbarReducer,
    // wishlist: wishlistReducer,
  },
});



export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;