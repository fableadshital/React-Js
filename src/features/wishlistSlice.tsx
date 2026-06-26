// import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// interface WishlistItem {
//     id: number | string;
//     name: string;
//     price: number;
//     image: string;
// }

// interface WishlistState {
//     wishlistByUser: {
//         [email: string]: WishlistItem[];
//     };
// }

// const initialState: WishlistState = {
//     wishlistByUser: {}
// };

// const wishlistSlice = createSlice({
//     name: 'wishlist',
//     initialState,

//     reducers: {

//         // Add item
//         addToWishlist: (
//             state,
//             action: PayloadAction<{
//                 userEmail: string;
//                 product: WishlistItem;
//             }>
//         ) => {

//             const { userEmail, product } = action.payload;

//             // Create array if user doesn't exist
//             if (!state.wishlistByUser[userEmail]) {
//                 state.wishlistByUser[userEmail] = [];
//             }

//             // Check duplicate
//             const alreadyExists = state.wishlistByUser[userEmail].find(
//                 (item) => item.id === product.id
//             );

//             // Add only if not exists
//             if (!alreadyExists) {
//                 state.wishlistByUser[userEmail].push(product);
//             }
//         },

//         // Remove item
//         removeFromWishlist: (
//             state,
//             action: PayloadAction<{
//                 userEmail: string;
//                 productId: number | string;
//             }>
//         ) => {

//             const { userEmail, productId } = action.payload;

//             state.wishlistByUser[userEmail] =
//                 state.wishlistByUser[userEmail]?.filter(
//                     (item) => item.id !== productId
//                 ) || [];
//         },

//         // Clear wishlist
//         clearWishlist: (
//             state,
//             action: PayloadAction<string>
//         ) => {

//             const userEmail = action.payload;

//             state.wishlistByUser[userEmail] = [];
//         }
//     }
// });

// export const {
//     addToWishlist,
//     removeFromWishlist,
//     clearWishlist
// } = wishlistSlice.actions;

// export default wishlistSlice.reducer;