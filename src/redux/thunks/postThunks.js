import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const apiThinks = createAsyncThunk(
    'post/data',
    async () => {
        const respnse = await axios.get('https://jsonplaceholder.typicode.com/posts')
        return respnse.data;
    }
)