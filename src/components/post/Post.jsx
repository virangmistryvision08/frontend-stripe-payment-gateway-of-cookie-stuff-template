import React from "react";
import styles from "./Post.module.css";
import { useNavigate } from "react-router-dom";

const Post = ({ img, name, date, postId, description }) => {
  const navigate = useNavigate();

  const handleReadMore = (Id) => {
    navigate(`/posts/${Id}`);
  }
  
  return (
    <div onClick={() => handleReadMore(postId)} className={`${styles.post} cursor-pointer`}>
      <div className={styles.postImg}>
        <img src={img} alt={`${name} Image`} />
      </div>
      <div className={styles.content}>
        <h1 className={styles.name}>{name}</h1>
        <p className={`${styles.date}  text-[#919191ec]`} >{date}</p>
        <p className={styles.text} >{description}</p>
        <div className={styles.button}>Read More <i className="fa-solid fa-angles-right"></i></div>
      </div>
    </div>
  );
};

export default Post;
