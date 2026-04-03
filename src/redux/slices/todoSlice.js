import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    todoList: [{ id: 1, data: 'Learn redux' }]
}

const TodoSclice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        AddTodo: (state, action) => {
            state.todoList.push({ id: nanoid(), data: action.payload })
        },
        DeleteTodo: (state, action) => {
            console.log("Delete Roof", action)
        },
        EditTodo: (state, action) => {
            console.log("Edit Todo Roof", action)
        },
    }
})


export const { AddTodo, DeleteTodo, EditTodo } = TodoSclice.actions;
export default TodoSclice.reducer;