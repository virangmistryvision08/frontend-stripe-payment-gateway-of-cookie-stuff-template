import { configureStore } from "@reduxjs/toolkit";
import addToCartReducer from "../slices/addToCartSlice";
import allCourseReducer from "./reducers/allCourses";
import allPostsReducer from "./reducers/allPosts";
import productReducer from "../slices/productSlice";

export const store = configureStore({
    reducer:{
        cart: addToCartReducer,
        allCourses: allCourseReducer,
        allPosts: allPostsReducer,
        products: productReducer
    }
})