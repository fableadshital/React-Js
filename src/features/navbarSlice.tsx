import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  count: 0,
};

const navbarSlice = createSlice({
  name: "navbar",
  initialState,
  reducers: {
    increaseNavbarCount: (state) => {
      state.count += 1;
    },
  },
});

export const { increaseNavbarCount } = navbarSlice.actions;
export default navbarSlice.reducer;