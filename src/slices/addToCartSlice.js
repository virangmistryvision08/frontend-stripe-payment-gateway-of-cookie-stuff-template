import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import Cookies from "js-cookie";

const initialState = {
  items: [],
};

const addToCartSlice = createSlice({
  name: "addToCart",
  initialState,
  reducers: {
    getCarts: (state, action) => {
      state.items = action.payload || [];
    },
    decreaseQuantity: (state, action) => {
      const id = action.payload;
      const item = state.items.find((i) => {
        return i.id === id;
      });
      if (item) {
        item.quantity -= 1;
        if (item.quantity <= 0) {
          state.items = state.items.filter((i) => i.id !== id);
        }
      }
    },
    deleteItem: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter((i) => i._id !== id);
    },
    clearCart: (state) => {
      console.log(state,'state');
      state.items = [];
    },
  },
});

export const get_carts = createAsyncThunk(
  "get_carts",
  async (token, { dispatch }) => {
    await axios
      .get("http://localhost:7000/api/add-to-cart/get-all-carts", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        if (res.data.data.length === 0) {
          dispatch(clearCart());
        } else {
          dispatch(getCarts(res.data.data[0].items));
        }
      })
      .catch((error) => {
        console.log(error.message);
      });
  }
);

export const add_cart = createAsyncThunk(
  "add_cart",
  async ({ product, setSnackbarMsg, setSnackbarOpen, token }, { dispatch }) => {
   await axios
      .post(
        `http://localhost:7000/api/add-to-cart/add-in-cart/${product._id}`,{},
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then(() => {
        setSnackbarMsg(`${product.productName} added to cart!`);
        setSnackbarOpen(true);
        dispatch(get_carts(token));
      })
      .catch((error) => {
        console.log(error.message);
      });
  }
);

export const increase_quantity = createAsyncThunk(
  "increase_quantity",
  ({courseId, token}, { dispatch }) => {
    axios
      .post(
        `http://localhost:7000/api/add-to-cart/increment-quantity/${courseId}`,{},{headers:{Authorization:`Bearer ${token}`}}
      )
      .then(() => {
        dispatch(get_carts(token));
      })
      .catch((error) => {
        console.log(error.message);
      });
  }
);

export const decrease_quantity = createAsyncThunk(
  "decrease_quantity",
  ({courseId, token}, { dispatch }) => {
    axios
      .post(
        `http://localhost:7000/api/add-to-cart/decrement-quantity/${courseId}`,{},{headers:{Authorization:`Bearer ${token}`}}
      )
      .then(() => {
        dispatch(get_carts(token));
        dispatch(decreaseQuantity(courseId));
      })
      .catch((error) => {
        console.log(error.message);
      });
  }
);

export const delete_item = createAsyncThunk(
  "delete_item",
  ({ id, setSnackbarOpen, setSnackbarMsg, token }, { dispatch }) => {
    axios
      .delete(`http://localhost:7000/api/add-to-cart/remove-from-cart/${id}`,{headers:{Authorization:`Bearer ${token}`}})
      .then((res) => {
        setSnackbarOpen(true);
        setSnackbarMsg(`${res.data.message}`);
        dispatch(get_carts(token));
        dispatch(deleteItem(id));
      })
      .catch((error) => {
        console.log(error.message);
      });
  }
);

export const clear_carts = createAsyncThunk(
  "clear_carts",
  (token, { dispatch }) => {
    axios
      .delete(`http://localhost:7000/api/add-to-cart/clear-carts`,{headers:{Authorization:`Bearer ${token}`}})
      .then(() => {
        dispatch(get_carts(token));
        dispatch(clearCart());
      })
      .catch((error) => {
        console.log(error.message);
      });
  }
);

export const { getCarts, decreaseQuantity, deleteItem, clearCart } =
  addToCartSlice.actions;
export default addToCartSlice.reducer;
