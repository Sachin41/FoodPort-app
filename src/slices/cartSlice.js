import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
const API_URL = import.meta.env.VITE_API_URL;

// Shared request helper for the cart thunks. A non-2xx response (401, 400
// "Unknown menu item", 500...) or a network error becomes a rejected action
// with a readable message, so the fulfilled reducers only ever see a real cart.
async function cartRequest(path, { method = "GET", body } = {}, rejectWithValue) {
    try {
        const res = await fetch(`${API_URL}/api/cart${path}`, {
            method,
            headers: {
                ...(body ? { "Content-Type": "application/json" } : {}),
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            body: body ? JSON.stringify(body) : undefined,
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
            return rejectWithValue(data.message || `Cart request failed (${res.status})`);
        }
        return data;
    } catch (error) {
        return rejectWithValue(error.message || "Network error");
    }
}

// GET /api/cart returns { cart: { items } }; normalise it to { items }.
export const fetchCart = createAsyncThunk("cart/fetchCart", async (_, { rejectWithValue }) => {
    const data = await cartRequest("", {}, rejectWithValue);
    return data?.cart ? { items: data.cart.items || [] } : data;
});

export const addItemToCart = createAsyncThunk("cart/addItemToCart", (item, { rejectWithValue }) =>
    cartRequest("/addItem", { method: "POST", body: item }, rejectWithValue)
);

export const removeItemFromCart = createAsyncThunk("cart/removeItemFromCart", (itemId, { rejectWithValue }) =>
    cartRequest("/removeItem", { method: "PATCH", body: { menuItemId: itemId } }, rejectWithValue)
);

export const clearCart = createAsyncThunk("cart/clearCart", (_, { rejectWithValue }) =>
    cartRequest("/clear", { method: "DELETE" }, rejectWithValue)
);

// Every successful cart response carries the full item list.
const setItems = (state, items = []) => {
    state.loading = false;
    state.error = null;
    state.cartItems = items;
    state.totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
};
const setPending = (state) => { state.loading = true; };
const setError = (state, action) => {
    state.loading = false;
    state.error = action.payload || action.error.message;
};

const cartSlice = createSlice({
    name: 'cart',
    initialState: { totalItems: 0, cartItems: [], loading: false, error: null },
    reducers: {
        resetCart(state) {
            state.totalItems = 0;
            state.cartItems = [];
            state.loading = false;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        for (const thunk of [fetchCart, addItemToCart, removeItemFromCart, clearCart]) {
            builder
                .addCase(thunk.pending, setPending)
                .addCase(thunk.fulfilled, (state, action) => setItems(state, action.payload?.items))
                .addCase(thunk.rejected, setError);
        }
    }
})

export const { resetCart } = cartSlice.actions;
export default cartSlice.reducer;