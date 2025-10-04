import React, { useState } from "react";
import Card from "../card/Card";
import styles from "./AllCourses.module.css";
import Title from "../title/Title";
import Footer from "../footer/Footer";
import ContactUs from "../contactUs/ContactUs";
import { useEffect } from "react";
import axios from "axios";
import Cookies from "js-cookie";

const AllCourses = () => {
  const [cards, setCards] = useState([]);
  const token = Cookies.get("authToken");

  const get_all_courses = async () => {
    await axios
      .get("http://localhost:7000/api/product/get-all-products")
      .then((res) => {
        setCards([...res.data.data]);
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  useEffect(() => {
    console.log(token,'token courses')
    get_all_courses();
  }, [token]);
  
  return (
    <>
      <div id={styles.main}>
        <div id={styles.container_fluid}>
          <div id={styles.container}>
            <Title
              text="All Courses"
              content1="We Specialise in organising Professional"
              content2="Traning Courses"
            />

            <div id={styles.cardContainer}>
              {cards.map((card) => {
                return (
                  <Card
                    key={card._id}
                    
                    courseId={card._id}
                    src={card.productImg}
                    name={card.productName}
                    price={card.productPrice}
                    course={card.course}
                    product={card}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <ContactUs/>
      <Footer />
    </>
  );
};

export default AllCourses;
