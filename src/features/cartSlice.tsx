import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CartItem {
    id: number;
    name: string;
    price: number;
    img: string;
    quantity: number;
}

interface CartState {
    cartsByUser: Record<string, CartItem[]>;
}

const initialState: CartState = {
    cartsByUser: JSON.parse(localStorage.getItem('moon_carts_by_user') || '{}'),
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {

        // 🟢 ADD TO CART
        addToCart: (
            state,
            action: PayloadAction<{ item: Omit<CartItem, 'quantity'>; userId: string }>
        ) => {
            const { item, userId } = action.payload;

            if (!state.cartsByUser[userId]) {
                state.cartsByUser[userId] = [];
            }

            const existing = state.cartsByUser[userId].find(i => i.id === item.id);

            if (existing) {
                existing.quantity += 1;
            } else {
                state.cartsByUser[userId].push({ ...item, quantity: 1 });
            }

            localStorage.setItem(
                'moon_carts_by_user',
                JSON.stringify(state.cartsByUser)
            );
        },

        // ➕ INCREMENT
        incrementQuantity: (
            state,
            action: PayloadAction<{ id: number; userId: string }>
        ) => {
            const { id, userId } = action.payload;

            const item = state.cartsByUser[userId]?.find(i => i.id === id);

            if (item) {
                item.quantity += 1;
                localStorage.setItem(
                    'moon_carts_by_user',
                    JSON.stringify(state.cartsByUser)
                );
            }
        },

        // ➖ DECREMENT
        decrementQuantity: (
            state,
            action: PayloadAction<{ id: number; userId: string }>
        ) => {
            const { id, userId } = action.payload;

            const item = state.cartsByUser[userId]?.find(i => i.id === id);

            if (item && item.quantity > 1) {
                item.quantity -= 1;
                localStorage.setItem(
                    'moon_carts_by_user',
                    JSON.stringify(state.cartsByUser)
                );
            }
        },

        // ❌ REMOVE ITEM
        removeItem: (
            state,
            action: PayloadAction<{ id: number; userId: string }>
        ) => {
            const { id, userId } = action.payload;

            if (state.cartsByUser[userId]) {
                state.cartsByUser[userId] =
                    state.cartsByUser[userId].filter(i => i.id !== id);

                localStorage.setItem(
                    'moon_carts_by_user',
                    JSON.stringify(state.cartsByUser)
                );
            }
        },

        // 🧹 CLEAR CART
        clearUserCart: (state, action: PayloadAction<string>) => {
            delete state.cartsByUser[action.payload];

            localStorage.setItem(
                'moon_carts_by_user',
                JSON.stringify(state.cartsByUser)
            );
        },
    }
});

export const {
    addToCart,
    incrementQuantity,
    decrementQuantity,
    removeItem,
    clearUserCart
} = cartSlice.actions;

export default cartSlice.reducer;