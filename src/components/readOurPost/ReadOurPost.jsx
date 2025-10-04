import React from "react";
import Title from "../title/Title.jsx";
import styles from "./ReadOurPost.module.css";
import Post from "../post/Post.jsx";
import { useSelector } from "react-redux";

const ReadOurPost = () => {

  const allPosts = useSelector((state) => state.allPosts.allPosts);

  return (
    <>
      <div className={styles.wrapper}>
        <div className={styles.container}>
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
    </>
  );
};

export default ReadOurPost;
