import { createSlice } from "@reduxjs/toolkit";
import { apiThinks } from "../thunks/postThunks";


const initialState = {
    data: [],
    loading: false,
    error: null
}

const apiSlice = createSlice({
    name: "api",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(apiThinks.pending, (state) => {
                state.loading = true;
            })

            .addCase(apiThinks.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })

            .addCase(apiThinks.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    }
})

export default apiSlice.reducer;


