// import React, { useEffect, useState } from "react";
import styles from "./AllPosts.module.css";
import Title from "../title/Title";
import { useSelector } from "react-redux";
import Post from "../post/Post";
import Footer from "../footer/Footer";
import { useTheme } from "../../context/themeContext";
import ContactUs from "../contactUs/ContactUs";
import { useState } from "react";
import { Button, Tooltip } from "@mui/material";

const AllPosts = () => {
  const allPosts = useSelector((state) => state.allPosts.allPosts);

  const {theme, setTheme} = useTheme();
  const [open, setOpen] = useState(false);
  
  return (
    <>
      <div className={styles.wrapper} style={{backgroundColor: theme === "dark" ? "#121212" : "#f5f5f5", color: theme === "dark" ? "#f5f5f5" : "#121212"}}>
        <div className={styles.container}>
          <Tooltip open={open} onClose={() => setOpen(false)} onOpen={() => setOpen(true)} title={theme === "dark" ? "Apply Light Mode" : "Apply Dark Mode"} placement="left">
      {/* <Button>Controlled</Button> */}
          <div className={`h-[40px] w-[40px] rounded-full flex justify-center items-center border-2 ${theme === "dark" ? "bg-white border-yellow-600 text-yellow-600" : "border-black bg-black text-white"} ms-auto cursor-pointer`} onClick={()=>setTheme(theme === "dark" ? "light" : "dark")} style={{textAlign:"end", padding:"5px 10px"}}>{theme === "dark" ? <i class="fa-solid fa-sun"></i> : <i class="fa-solid fa-moon"></i>}</div>
    </Tooltip>
          <Title
            text="Read Our Post"
            content1="We Specialise in organising Professional Traning Courses"
          />

          <div className={styles.postContainer}>
            {allPosts.map((post) => {
              return <Post key={post.id} name={post.postName} date={post.date} img={post.postImg} postId={post.id} description={post.description} />;
            })}
          </div>
        </div>
      </div>
      <ContactUs/>
      <Footer/>
    </>
  );
};

export default AllPosts;
