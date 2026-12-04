import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface CartItem {
  id: string ;
  name?: string;
  title?: string;
  price: number;
  image?: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
}
const getInitialCart = () => {
  try {
    const saved = localStorage.getItem("cart_items");
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("Failed to parse cart_items:", error);
    return [];
  }
};
const initialState: CartState = {
  items: getInitialCart(),
  isOpen: false,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addProduct: (state, action: PayloadAction<Omit<CartItem, "quantity">>) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id,
      );

      if (existingItem) {
        existingItem.quantity += 1;
        localStorage.setItem("cart_items", JSON.stringify(state.items));
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
        localStorage.setItem("cart_items", JSON.stringify(state.items));
      }
    },
    removeProduct: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      localStorage.setItem("cart_items", JSON.stringify(state.items));
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ id: string; quantity: number }>,
    ) => {
      const { id, quantity } = action.payload;

      if (quantity <= 0) {
        state.items = state.items.filter((item) => item.id !== id);
        return;
      }

      const updateProduct = state.items.find((item) => item.id === id);
      if (updateProduct) {
        updateProduct.quantity = quantity;
      }
    },
    openCart: (state) => {
      state.isOpen = true;
    },
    closeCart: (state) => {
      state.isOpen = false;
    },
    toggleCart: (state) => {
      state.isOpen = !state.isOpen;
    },
  },
});

export const { addProduct, openCart, closeCart, toggleCart, removeProduct,updateQuantity } =
  cartSlice.actions;
export default cartSlice.reducer;
