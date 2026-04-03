import { configureStore } from "@reduxjs/toolkit";
import TodoSclice from "./slices/todoSlice";
import CounterStore from "./slices/counterSlice"
import apiSlice from "./slices/apiSlice"

export const store = configureStore({
    reducer: {
        toDoStore: TodoSclice,
        CounterStore:CounterStore,
        api:apiSlice
    }

})