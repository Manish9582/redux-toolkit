import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    todoList: []
}

const TodoSclice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        AddTodo: (state, action) => {
            state.todoList.push({ id: nanoid(), data: action.payload })
        },
        DeleteTodo: (state, action) => {
            state.todoList = state.todoList.filter(
                (item) => item.id !== action.payload
            );
        },
        EditTodo: (state, action) => {
            const { id, data } = action.payload;
            let getValue = state.todoList.find((data) => data.id == id);
            if (getValue) getValue.data = data
        },
    }
})


export const { AddTodo, DeleteTodo, EditTodo } = TodoSclice.actions;
export default TodoSclice.reducer;