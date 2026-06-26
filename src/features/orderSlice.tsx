// import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//   ordersByUser: JSON.parse(
//     localStorage.getItem("orders") || "{}"
//   ),
// };
// const orderSlice = createSlice({
//   name: "order",

//   initialState,

//   reducers: {

//     // PLACE ORDER
//     placeOrder: (state, action) => {

//       const { userId, order } = action.payload;

//       // USER ARRAY CREATE
//       if (!state.ordersByUser[userId]) {
//         state.ordersByUser[userId] = [];
//       }

//       // ADD ORDER
//       state.ordersByUser[userId].push(order);
//       localStorage.setItem(
//   "orders",
//   JSON.stringify(state.ordersByUser)
// );
//     },

//   },
// });

// // EXPORT ACTION
// export const { placeOrder } = orderSlice.actions;

// // EXPORT REDUCER
// export default orderSlice.reducer;


import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  ordersByUser: JSON.parse(localStorage.getItem("orders") || "{}"),
  lastOrder: null,
};

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    placeOrder: (state, action) => {
      const { userId, order } = action.payload;

      if (!state.ordersByUser[userId]) {
        state.ordersByUser[userId] = [];
      }

      state.ordersByUser[userId].push(order);

      localStorage.setItem(
        "orders",
        JSON.stringify(state.ordersByUser)
      );

      state.lastOrder = order;
    },
  },
});

export const { placeOrder } = orderSlice.actions;
export default orderSlice.reducer;