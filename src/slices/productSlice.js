import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({
    name: "product",
    initialState: {
        products: []
    },
    reducers: {
        getProducts: (state, action) => {
            state.products = action.payload;
        },
        addProduct: (state, action) => {
            state.products.push()
        }
    }
});

export const get_products = createAsyncThunk("get_products", (data, { dispatch }) => {
    axios.get("http://localhost:7000/api/product/get-all-products").then((res) => {
        dispatch(getProducts(res.data.data));
    }).catch((error) => {
        console.log(error.message);
    })
})

export const { getProducts, addProduct } = productSlice.actions;

export default productSlice.reducer;