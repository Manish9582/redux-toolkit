import { configureStore } from "@reduxjs/toolkit";
import TodoSclice from "./slices/todoSlice";

export const store = configureStore({
    reducer: {
        toDoStore: TodoSclice
    }

})