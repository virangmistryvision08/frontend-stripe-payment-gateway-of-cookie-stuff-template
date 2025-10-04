import React from "react";
import styles from "./Title.module.css";
import { useTheme } from "../../context/themeContext";

const Title = ({ text, content1, content2 }) => {
  const {theme} = useTheme();

  return (
    <>
      <div id={styles.wrapper}>
        <h1 id={styles.title} >{text}</h1>
        {content1 || content2 ? (
          <p id={styles.content} className={`${theme === "light" ? "text-[#919191ec]" : "text-[#919191ec]"}`}>
            {content1} <br /> {content2}
          </p>
        ) : (
          ""
        )}
      </div>
    </>
  );
};

export default Title;
