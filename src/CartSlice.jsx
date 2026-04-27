import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  itemsById: {},
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action) {
      const item = action.payload
      const existing = state.itemsById[item.id]
      if (existing) {
        existing.quantity += 1
        return
      }
      state.itemsById[item.id] = { ...item, quantity: 1 }
    },
    removeItem(state, action) {
      const id = action.payload
      delete state.itemsById[id]
    },
    updateQuantity(state, action) {
      const { id, quantity, change } = action.payload
      const existing = state.itemsById[id]
      if (!existing) return

      if (typeof quantity === 'number') {
        existing.quantity = quantity
      } else if (typeof change === 'number') {
        existing.quantity += change
      }

      if (existing.quantity <= 0) {
        delete state.itemsById[id]
      }
    },
  },
})

export const { addItem, removeItem, updateQuantity } = cartSlice.actions

export const selectCartItemsById = (state) => state.cart.itemsById

export const selectCartItems = (state) => Object.values(state.cart.itemsById)

export const selectTotalQuantity = (state) =>
  Object.values(state.cart.itemsById).reduce(
    (sum, item) => sum + item.quantity,
    0,
  )

export const selectTotalCost = (state) =>
  Object.values(state.cart.itemsById).reduce(
    (sum, item) => sum + item.quantity * item.price,
    0,
  )

export default cartSlice.reducer
