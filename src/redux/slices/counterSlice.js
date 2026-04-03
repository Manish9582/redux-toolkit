import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    counter: 0,
}

const CounterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        Increament: (state, action) => {
            state.counter += action.payload;
        },
        Decrement: (state, action) => {
            state.counter -= action.payload;
        },
        ResetCounter: (state, action) => {
            state.counter = action.payload;
        }
    }
})

export const { Increament, Decrement, ResetCounter } = CounterSlice.actions;

export default CounterSlice.reducer;