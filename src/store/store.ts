import { configureStore } from '@reduxjs/toolkit'
import Cartreducer from './cartSlice'
import { loadCartState, saveCartState } from '../../localStorage'

const persistedCart = loadCartState();

export const store = configureStore({
    reducer: {
        cart: Cartreducer
    },
    preloadedState: {
        cart: persistedCart ?? [], // fallback to empty array if nothing is in localStorage
    },

})

store.subscribe(() => {
    saveCartState(store.getState().cart);
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch


