import React, { useState, useEffect } from "react";
import styles from "./Nav.module.css";
import logo from "../../../images/Group.png";
import { Link, NavLink, useNavigate } from "react-router-dom";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useDispatch, useSelector } from "react-redux";
import {
  Alert,
  Avatar,
  Badge,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Modal,
  Snackbar,
  Tooltip,
  Typography,
  useMediaQuery,
} from "@mui/material";
import {
  clear_carts,
  clearCart,
  decrease_quantity,
  delete_item,
  get_carts,
  increase_quantity,
} from "../../slices/addToCartSlice";
import RemoveShoppingCartIcon from "@mui/icons-material/RemoveShoppingCart";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import Cookies from "js-cookie";
import Stack from "@mui/material/Stack";
import { jwtDecode } from "jwt-decode";
import { loadStripe } from "@stripe/stripe-js";
import axios from "axios";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "black",
  color: "white",
  border: "2px solid #ff9100",
  boxShadow: 50,
  p: 4,
  borderRadius: "10px",
};

function stringToColor(string) {
  let hash = 0;
  let i;

  for (i = 0; i < string.length; i += 1) {
    hash = string.charCodeAt(i) + ((hash << 5) - hash);
  }

  let color = "#";

  for (i = 0; i < 3; i += 1) {
    const value = (hash >> (i * 8)) & 0xff;
    color += `00${value.toString(16)}`.slice(-2);
  }

  return color;
}

function stringAvatar(name) {
  return {
    sx: {
      bgcolor: stringToColor(name),
    },
    children:
      name.split(" ").length === 1
        ? `${name[0].toUpperCase()}`
        : `${name.split(" ")[0][0].toUpperCase()}${name
          .split(" ")[1][0]
          .toUpperCase()}`,
  };
}

const Nav = () => {
  const [show, setShow] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [id, setId] = useState(null);
  let cartItems = useSelector((state) => state.cart.items);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [openTooltip, setOpenTooltip] = useState();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMsg, setSnackbarMsg] = useState("");
  const token = Cookies.get("authToken");
  const [isLogin, setIsLogin] = useState(false);
  const [userName, setUserName] = useState({});
  const [openLogout, setOpenLogout] = useState(false);
  // const stripePromise = loadStripe("pk_test_51SE5lZLErBUz2knmQxswGhAjB3f9MriHVmuLqj1SngvKiqJEFFPP1egnonxxokymYwJbZDumK2pY7LtVrn2n5eY200noTMFKKu")

  const isMobile = useMediaQuery("(max-width:700px)");

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.product.productPrice * item.quantity,
    0
  );

  useEffect(() => {
    if (token === undefined) {
      setIsLogin(false);
    } else {
      const decode = jwtDecode(token);
      setUserName({ ...decode });
      setIsLogin(true);
    }
  }, [token]);

  useEffect(() => {
    dispatch(get_carts(token));
  }, [token]);

  const deleteProduct_AddToCart = (productId) => {
    setOpenDelete(true);
    setId(productId);
  };

  const confirmationOfDeleteModal = () => {
    dispatch(delete_item({ id, setSnackbarOpen, setSnackbarMsg, token }));
    setOpenDelete(false);
    setId(null);
  };

  const cancelConfirmationOfDeleteModal = () => {
    setOpenDelete(false);
    setId(null);
  };

  const handleCloseDeleteModal = () => {
    setOpenDelete(false);
  };

  const goToHome = () => {
    navigate("/");
    setShow(false);
  };

  const handleLogout = () => {
    setOpenLogout(true);
  };




  // For Payment Gateway of Stripe

  const buyNow = async (token) => {
    try {
      const response = await fetch("http://localhost:7000/api/add-to-cart/checkout", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId:userName._id, products: cartItems }),
      });

      const session = await response.json();

      if (!session?.url) {
        setSnackbarMsg("Payment session could not be created");
        setSnackbarOpen(true);
        return;
      }
      window.location.href = session.url;

    } catch (error) {
      console.error("BuyNow Error:", error);
      setSnackbarMsg("Something went wrong with checkout.");
      setSnackbarOpen(true);
    }
  };




  return (
    <>
      <div id={styles.wrapper}>
        <nav>
          <div onClick={() => goToHome()} className={styles.logo}>
            <img className={styles.logoImg} src={logo} alt="Logo" />
            <div className={styles.logoText}>
              <p>Cooking</p> Stuff
            </div>
          </div>

          <span className={`${styles.tabs} ${show && styles.show}`}>
            <NavLink
              onClick={() => setShow(false)}
              to="/"
              className={styles.list}
            >
              Home
            </NavLink>
            <NavLink
              onClick={() => setShow(false)}
              to="/all-courses"
              className={styles.list}
            >
              All Course
            </NavLink>
            <NavLink
              onClick={() => setShow(false)}
              to="/contact-us"
              className={styles.list}
            >
              Contact Us
            </NavLink>
            <NavLink
              onClick={() => setShow(false)}
              to="/posts"
              className={styles.list}
            >
              Posts
            </NavLink>
          </span>

          <div className={`${styles.navButtons} ${show && styles.show}`}>
            {isLogin ? (
              <>
                <div onClick={() => setShow(false)}>
                  <IconButton
                    size="medium"
                    color="inherit"
                    onClick={() => setCartOpen(true)}
                  >
                    <Badge badgeContent={cartItems.length} color="error">
                      {/* <ShoppingCartIcon className={`${styles.list}`} /> */}
                      <Tooltip
                        title="Your Cart"
                        onOpen={() => setOpenTooltip(true)}
                        onClose={() => setOpenTooltip(false)}
                      >
                        <i
                          style={{ color: "gray" }}
                          className={`fa-solid fa-cart-shopping ${styles.list}`}
                        ></i>
                      </Tooltip>
                    </Badge>
                  </IconButton>
                </div>
                <Stack className="cursor-pointer" direction="row" spacing={2}>
                  <Avatar
                    {...stringAvatar(
                      userName?.fullName || <i class="fa-solid fa-user"></i>
                    )}
                  />
                </Stack>
                <Link onClick={handleLogout} className={styles.list}>
                  Logout
                </Link>
              </>
            ) : (
              <>
                <Link
                  onClick={() => setShow(false)}
                  to="/sign-in"
                  className={styles.list}
                >
                  Sign In
                </Link>
                <Link
                  className="bg-[#f09106] text-white hover:outline hover:outline-[#f09106] hover:bg-white hover:text-[#f09106] py-4 px-8 rounded-full"
                  onClick={() => setShow(false)}
                  to="sign-up"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          <div className={styles.hamburgerIcon} onClick={() => setShow(!show)}>
            {show ? (
              <i className="fa-solid fa-xmark"></i>
            ) : (
              <i className="fa-solid fa-bars"></i>
            )}
          </div>
        </nav>
      </div>

      <Drawer
        anchor="right"
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        PaperProps={{ sx: { width: isMobile ? "100%" : 600 } }}
      >
        <Container
          sx={{
            width: "100%",
            p: 2,
            display: "flex",
            flexDirection: "column",
            height: "100%",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Typography
              sx={{ display: "flex", alignItems: "center", gap: "10px" }}
              variant="h6"
            >
              {cartItems.length === 0 ? (
                <RemoveShoppingCartIcon />
              ) : (
                <ShoppingCartIcon />
              )}{" "}
              Your Cart
            </Typography>
            <Button
              onClick={() => dispatch(clear_carts(token))}
              // size={{ xs: "small", sm: "medium" }}
              sx={{
                width: { xs: "120px", sm: "150px" },
                fontSize: { xs: "12px" },
                color: "#ff9106",
                outlineColor: "#ff9106",
              }}
              variant="outlined"
            >
              Remove All
            </Button>
            <IconButton onClick={() => setCartOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>

          <Divider sx={{ mb: 2 }} />

          {cartItems.length === 0 ? (
            <Typography
              variant="body1"
              sx={{
                backgroundImage: "url('../../../images/empty_cart.jpg')",
                height: "100vh",
                width: "100%",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                backgroundSize: "cover",
                objectFit: "cover",
              }}
            ></Typography>
          ) : (
            <List sx={{ flexGrow: 1, overflowY: "auto" }}>
              {cartItems.map((item) => (
                <ListItem
                  divider
                  key={item._id}
                  secondaryAction={
                    <IconButton
                      edge="end"
                      onClick={() => deleteProduct_AddToCart(item.product._id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  }
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    alignItems: { xs: "flex-start", sm: "center" },
                    gap: 1,
                  }}
                >
                  <ListItemAvatar>
                    <Avatar
                      src={item.product.productImg}
                      alt={item.product.productName}
                    />
                  </ListItemAvatar>
                  <ListItemText
                    primary={item.product.productName}
                    primaryTypographyProps={{ color: "black" }}
                    secondary={`Price: ₹${item.product.productPrice} | Qty: ${item.quantity
                      } | Total: ₹${item.product.productPrice * item.quantity}`}
                  />
                  <Box
                    sx={{ display: "flex", gap: 1, ml: { xs: "0", sm: "2" } }}
                  >
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() =>
                        dispatch(
                          decrease_quantity({
                            courseId: item.product._id,
                            token,
                          })
                        )
                      }
                    >
                      <RemoveCircleOutlineIcon />
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() =>
                        dispatch(
                          increase_quantity({
                            courseId: item.product._id,
                            token,
                          })
                        )
                      }
                    >
                      <AddCircleOutlineIcon />
                    </Button>
                  </Box>
                </ListItem>
              ))}
            </List>
          )}

          {cartItems.length > 0 && (
            <Box sx={{ mt: 2 }}>
              <Divider sx={{ mb: 1 }} />
              <Typography variant="subtitle1" sx={{ mb: 1 }}>
                Total: ₹{totalPrice}
              </Typography>
              <Button
                onClick={() => buyNow(token)}
                variant="contained"
                sx={{ bgcolor: "#f99106", color: "white" }}
                fullWidth
              >
                Checkout
              </Button>
            </Box>
          )}
        </Container>
      </Drawer>

      {/* Delete Modal */}
      <Modal
        open={openDelete}
        onClose={handleCloseDeleteModal}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            width: { xs: "90%", sm: "400px" },
            bgcolor: "background.paper",
            boxShadow: 24,
            padding: { xs: "10px", sm: "20px" },
            borderRadius: "10px",
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
          className="outline-none"
        >
          <Typography
            sx={{ color: "GrayText" }}
            id="modal-modal-title"
            variant="h6"
            component="h2"
          >
            Are you sure you want to Remove it ?
          </Typography>
          <Typography
            sx={{
              marginTop: 2,
              display: "flex",
              alignItems: "center",
              gap: "30px",
              justifyContent: "center",
            }}
          >
            <Button
              variant="contained"
              color="primary"
              onClick={cancelConfirmationOfDeleteModal}
            >
              No
            </Button>
            <Button
              variant="contained"
              color="error"
              onClick={confirmationOfDeleteModal}
            >
              Yes
            </Button>
          </Typography>
        </Box>
      </Modal>

      {/* For Message */}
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

      <Modal
        open={openLogout}
        onClose={() => setOpenLogout(false)}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Logout Confirmation!
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            Are You Sure You Want to Logout ?
          </Typography>
          <Typography
            sx={{
              marginTop: 2,
              display: "flex",
              alignItems: "center",
              gap: "30px",
              justifyContent: "center",
            }}
          >
            <Button
              variant="contained"
              color="primary"
              onClick={() => setOpenLogout(false)}
            >
              No
            </Button>
            <Button
              variant="contained"
              color="error"
              onClick={() => {
                Cookies.remove("authToken");
                navigate("/sign-in");
                setOpenLogout(false);
                clearCart();
                // get_carts(token);
              }}
            >
              Yes
            </Button>
          </Typography>
        </Box>
      </Modal>
    </>
  );
};

export default Nav;
