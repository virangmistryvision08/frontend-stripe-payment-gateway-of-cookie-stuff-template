import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import Nav from "./components/nav/Nav";
import Home from "./components/home/Home";
import AllCourses from "./components/allCourses/AllCourses";
import ContactUsUI from "./components/contactUsUI/ContactUsUI";
import AllPosts from "./components/allPosts/AllPosts";
import SinglePost from "./components/singlePost/SinglePost";
import { ThemeProvider } from "./context/themeContext";
import ScrollToTop from "./components/ScrollToTop";
import CourseDetails from "./components/courseDetails/CourseDetails";
import PageNotFoud from "./components/PageNotFoud";
import SignUp from "./components/Signup";
import SignIn from "./components/SignIn";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import Success from "./components/checkout/Success";
import Cancel from "./components/checkout/Cancel";

function App() {
  // const [cookies, setCookies] = useState(false);

  // useEffect(() => {
  //   const token = Cookies.get("authToken");
  //   setCookies(!!token);
  //   if (token === undefined || !token) {
  //     setCookies(false);
  //     Cookies.remove("authToken");
  //   } else {
  //     setCookies(true);
  //   }
  // }, []);

  return (
    <>
      <ThemeProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Nav />
          <Routes>
            {/* {cookies ? (
              <>
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Navigate to="/" />} />
                <Route path="/all-courses" element={<AllCourses />} />
                <Route path="/all-courses/:id" element={<CourseDetails />} />
                <Route path="/contact-us" element={<ContactUsUI />} />
                <Route path="/posts" element={<AllPosts />} />
                <Route path="/posts/:id" element={<SinglePost />} />
              </>
            ) : (
              <> */}
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Navigate to="/" />} />
                <Route path="/all-courses" element={<AllCourses />} />
                <Route path="/all-courses/:id" element={<CourseDetails />} />
                <Route path="/contact-us" element={<ContactUsUI />} />
                <Route path="/posts" element={<AllPosts />} />
                <Route path="/posts/:id" element={<SinglePost />} />
                <Route path="/sign-up" element={<SignUp />} />
                <Route path="/sign-in" element={<SignIn />} />
                <Route path="/payment-success" element={<Success />} />
                <Route path="/payment-error" element={<Cancel />} />
              {/* </>
            )} */}
            <Route path="*" element={<PageNotFoud />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </>
  );
}

export default App;
