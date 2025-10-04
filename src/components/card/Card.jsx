import React, { useEffect, useState } from "react";
import styles from "./Card.module.css";
import {
  Alert,
  Box,
  Button,
  CardActions,
  ListItem,
  ListItemText,
  Snackbar,
} from "@mui/material";
import {
  add_cart,
  decrease_quantity,
  get_carts,
  increase_quantity,
} from "../../slices/addToCartSlice";
import { useDispatch, useSelector } from "react-redux";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const Card = ({ src, name, price, course, courseId, product }) => {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMsg, setSnackbarMsg] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const quantityState = useSelector((state) => state.cart.items);
  const token = Cookies.get("authToken");

  const cartItem = quantityState.find((item) => item.product._id === courseId);
  const isInCart = cartItem && cartItem.quantity > 0;

  const handleAdd = (product) => {
    dispatch(add_cart({ product, setSnackbarMsg, setSnackbarOpen, token }));
  };

  useEffect(() => {
    dispatch(get_carts(token));
  }, [token]);

  const handleGoToCardPage = (event) => {
    event.stopPropagation();
    navigate(`/all-courses/${courseId}`);
  };

  return (
    <div
      className="cursor-pointer"
      onClick={handleGoToCardPage}
      id={styles.card}
    >
      <div id={styles.divImg}>
        <img id={styles.featuredIMG} src={src} alt="" />
      </div>
      <div id={styles.content}>
        <div>
          <h2 id={styles.name}>{name} </h2>
          <p className={styles.lifeTimeAccess}>(Lifetime Access)</p>
          <div id={styles.rating}>
            <p style={{ color: "#f99106" }}>4.2</p>
            <div id={styles.stars}>
              <p style={{ color: "#f99106" }}>&#x2605;</p>
              <p style={{ color: "#f99106" }}>&#x2605;</p>
              <p style={{ color: "#f99106" }}>&#x2605;</p>
              <p style={{ color: "#f99106" }}>&#x2605;</p>
              <p style={{ color: "#f99106" }}>&#x2606;</p>
            </div>
            <p style={{ color: "#949494ff" }}>(2,002)</p>
          </div>
          <div id={styles.price}>
            {" "}
            <span id={styles.bigRuppesIcon}>&#8377; {price}</span>
            <span id={styles.smallRuppesIcon}>&#8377; 5000</span>
          </div>
        </div>

        {course ? <div id={styles.course}>{course}</div> : ""}
        <div
          className={styles.addToCart}
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: `${course ? "start" : "start"}`,
          }}
        >
          {isInCart ? (
            <ListItem>
              <Box sx={{ width: "80%", margin: "0 auto", display: "flex" }}>
                <Button
                  size="small"
                  variant="outlined"
                  onClick={(event) => {
                    event.stopPropagation();
                    dispatch(decrease_quantity({courseId, token}));
                  }}
                >
                  <RemoveIcon />
                </Button>
                <ListItemText
                  sx={{
                    textAlign: "center",
                  }}
                  primaryTypographyProps={{
                    sx: {
                      color: "black",
                      fontSize: "20px",
                    },
                  }}
                  primary={
                    quantityState.find((item) => item?.product._id === courseId)
                      ?.quantity
                  }
                />
                <Button
                  size="small"
                  variant="outlined"
                  onClick={(event) => {
                    event.stopPropagation();
                    dispatch(increase_quantity({courseId, token}));
                  }}
                >
                  <AddIcon />
                </Button>
              </Box>
            </ListItem>
          ) : (
            <CardActions>
              <Button
                sx={{
                  width: "100%",
                  background:
                    "linear-gradient(to left, #f99106 30%, #ffcc00 90%)",
                  "&:hover": {
                    background:
                      "linear-gradient(45deg, #e68005 30%, #ffb300 90%)",
                  },
                  display: "flex",
                  gap: "5px",
                }}
                variant="contained"
                size="large"
                onClick={(event) => {
                  event.stopPropagation();
                  handleAdd(product);
                }}
              >
                <ShoppingCartIcon />
                Add to Cart
              </Button>
            </CardActions>
          )}
        </div>
      </div>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity="success"
          sx={{ width: "100%" }}
        >
          {snackbarMsg}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default Card;
