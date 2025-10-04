import React from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import "./SinglePost.css";

const SinglePost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const posts = useSelector((state) => state.allPosts.allPosts);
  const post = posts.find((post) => post.id === +id);
  console.log(post, "post");
  // console.log(id,'id');
  return (
    <>
      <div className="p-5 md:p-10">
        <div className="post-wrapper">
          <div className="post">
            <img
              src={post.postImg}
              alt="Make Spicy Food"
              className="post-image"
            />

            <div className="post-content">
              <h1 className="post-title">{post.postName}</h1>
              <div className="post-date text-[1.4rem]">{post.date}</div>

              <p className="post-description">{post.description}</p>
            </div>
          </div>
        </div>

        <button
          onClick={() => navigate("/posts")}
          className="group text-center mx-auto flex items-center gap-1 bg-[#ff9106] text-white py-3 px-7 rounded-md"
        >
          <i className="fa-solid fa-arrow-left mr-2 transform transition-transform duration-300 group-hover:translate-x-[-4px]"></i>
          Back
        </button>
      </div>
    </>
  );
};

export default SinglePost;
