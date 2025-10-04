import React, { useState } from "react";
import logo from "../../images/Group.png";
import signup_signin_img from "../../images/signup_signin_img.png";
import signup_signin_img_center from "../../images/signup_signin_img_center.jpg";
import google_logo from "../../images/google_logo.png";
import facebook_logo from "../../images/fb_img.jpg";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { useDispatch } from "react-redux";
import { get_carts } from "../slices/addToCartSlice";

const SignIn = () => {
  const [user, setUser] = useState({});
  const [errorMSG, setErrorMSG] = useState({});
  const [spin, setSpin] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const getData = (e) => {
    user[e.target.name] = e.target.value;

    if (e.target.name === "email") {
      if (e.target.value === "" || e.target.value === undefined) {
        errorMSG[e.target.name] = "Email Is Required!";
      } else {
        if (!e.target.value.includes(".com")) {
          errorMSG[e.target.name] = "Please Enter Valid Email!";
        } else {
          errorMSG[e.target.name] = "";
        }
      }
    }

    if (e.target.name === "password") {
      if (e.target.value === "" || e.target.value === undefined) {
        errorMSG[e.target.name] = "Password Is Required!";
      } else {
        if (e.target.value.length <= 5) {
          errorMSG[e.target.name] = "Minimum 6 Characters Is Required!";
        } else {
          errorMSG[e.target.name] = "";
        }
      }
    }

    setErrorMSG({ ...errorMSG });
    setUser({ ...user });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!user.email || user.email.trim() === "") {
      newErrors.email = "Email is required!";
    } else if (!user.email.includes(".com")) {
      newErrors.email = "Please Enter Valid Email!";
    }

    if (!user.password || user.password.trim() === "") {
      newErrors.password = "Password is required!";
    } else if (user.password.length <= 5) {
      newErrors.password = "Minimum 6 Characters Is Required!";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrorMSG(newErrors);
      return;
    }
    setErrorMSG({});
    setSpin(true);

    // Login User
    axios
      .post("http://localhost:7000/api/auth/sign-in", user)
      .then((res) => {
        Cookies.set("authToken", res.data.token, {expires: 7});
        toast.success(res.data.message);
        navigate("/");
        setUser({});
        dispatch(get_carts());
        setSpin(false);
      })
      .catch((error) => {
        toast.error(
          error.response ? error.response.data.message : error.message
        );
        setSpin(false);
      });
  };

  return (
    <>
      <ToastContainer position="top-center" />
      <div className="min-h-[100vh] w-[100%] mx-auto pt-20 pb-10 md:pt-24 md:pb-7 font-[Poppins] flex flex-col md:flex-row gap-10 md:gap-0 justify-center items-center">
        <div className="w-full md:w-[50%] border-r-2 border-gray-200 md:min-h-[80vh] flex flex-col justify-center items-center gap-10">
          <div className="w-[200px] lg:w-[200px] flex flex-col">
            <img className="h-[3.8rem]" src={logo} alt="Logo" />
            <div className="flex gap-2 text-[23px] justify-end">
              <p className="text-[#f99106]">Cooking</p> Stuff
            </div>
          </div>
          <div
            className="w-[85%] h-[300px] lg:h-[400px] xl:w-[70%] xl:h-[500px] flex justify-center items-center"
            style={{
              backgroundImage: `url("${signup_signin_img}")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* <img className="w-[200px] h-[200px]" src={signup_signin_img_center} alt="Dish" /> */}
            <div
              className="w-[105px] h-[110px] 2xl:w-[140px] 2xl:h-[150px] rounded-full"
              style={{
                backgroundImage: `url("${signup_signin_img_center}")`,
                backgroundSize: "cover",
                backgroundPosition: "start",
              }}
            ></div>
          </div>
        </div>
        <div className="w-full md:w-[50%] h-full flex justify-center items-center">
          <div className="w-[80%] 2xl:w-[70%]">
            <h1 className="text-2xl 2xl:text-4xl font-semibold text-center mb-8">
              Welcome to Jammy
            </h1>
            <form onSubmit={handleLogin} className="" action="">
              <label
                className="mt-5 mb-0 font-normal text-lg"
                htmlFor="fullName"
              >
                Email
              </label>
              <input
                onChange={getData}
                value={user.email || ""}
                className="p-4 px-6 bg-gray-100 outline-[#f99106] border-none rounded-none"
                type="email"
                name="email"
                placeholder="Enter your Email here"
              />
              <span className="text-red-500">{errorMSG.email}</span>

              <label
                className="mt-5 mb-0 font-normal text-lg"
                htmlFor="fullName"
              >
                Password
              </label>
              <input
                onChange={getData}
                value={user.password || ""}
                className="p-4 px-6 bg-gray-100 outline-[#f99106] border-none rounded-none"
                type="password"
                name="password"
                placeholder="Enter your Password"
              />
              <span className="text-red-500">{errorMSG.password}</span>

              <div className="text-center">
                <button
                  type="submit"
                  className="bg-[#f99106] text-white rounded-none mt-10 w-[200px] py-3 text-xl"
                >
                  {spin ? (
                    <Spin
                      spinning={spin}
                      indicator={
                        <LoadingOutlined
                          style={{ fontSize: 24, color: "#fff" }}
                          spin={spin}
                        />
                      }
                    />
                  ) : (
                    "Login"
                  )}
                </button>
                <p className="mt-6 text-[15px]">
                  Don't have an account?{" "}
                  <span
                    onClick={() => navigate("/sign-up")}
                    className="text-[#f99106] hover:text-[#ffab35] cursor-pointer"
                  >
                    Register
                  </span>
                </p>
              </div>
            </form>
            <h1 className="text-2xl font-semibold mt-4 text-center">OR</h1>
            <div className="flex flex-col xl:flex-row justify-between items-center gap-5 mt-5">
              <div className="flex items-center gap-3 justify-center border-2 border-gray-400 py-1 ps-2 w-full xl:w-[48%] cursor-pointer hover:bg-gray-50">
                <img className="h-[45px]" src={google_logo} alt="Google Logo" />
                <p>Sign up with Google</p>
              </div>
              <div className="flex items-center gap-3 justify-center border-2 border-gray-400 py-1 ps-2 w-full xl:w-[48%] cursor-pointer hover:bg-gray-50">
                <img
                  className="h-[45px] rounded-full"
                  src={facebook_logo}
                  alt="Facebook Logo"
                />
                <p>Sign up with facebook</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignIn;
