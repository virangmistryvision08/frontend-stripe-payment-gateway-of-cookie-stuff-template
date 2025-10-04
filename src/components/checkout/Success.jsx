import React from "react";
import "./success.css"
import { Link } from "react-router-dom";

const Success = () => {
  return (
    <div className="wrapper">
      <div className="card">
        <div className="icon">✔</div>
        <h1>Payment Successful 🎉</h1>
        <p className="successMessage">
          Thank you for your purchase!
          Your order has been confirmed.
        </p>
        <Link to="/all-courses" className="btn">Continue Shopping</Link>
      </div>
    </div>
  );
};

export default Success;
