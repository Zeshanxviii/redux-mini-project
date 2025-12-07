import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface CartItem {
  id: number
  title: string
  price: number
  quantity: number
}

export type CartState = CartItem[]


const initialState: CartState = [];

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    add: (state, action: PayloadAction<CartItem>) => {
      state.push(action.payload)
    },
    remove: (state, action) => {
      return state.filter(item => item.id !== action.payload);
    },
  },
})

// Action creators are generated for each case reducer function
export const { add, remove, } = cartSlice.actions

export default cartSlice.reducer