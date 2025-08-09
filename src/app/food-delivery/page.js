"use client";

import { useState } from "react";
import FooddeliveryLogin from "../_components/fooddeliveryLogin";
import FooddeliverySignup from "../_components/fooddeliverysignin";
import Fooddeliveryheader from "../_components/fooddeliveryheader"; 
import Fooddeliveryfooter from "../_components/fooddeliveryfooter"
import "./style.css"; 

const Fooddelivery = () => {
  const [login, setlogin] = useState(true);

  return (
    <>
      <div className="container">
        <div>
          <Fooddeliveryheader />
        </div>
        
        <h1>Food Delivery (Login / Signup Page)</h1>

        {login ? <FooddeliveryLogin /> : <FooddeliverySignup />}

        <div>
          <button className="button-link" onClick={() => setlogin(!login)}>
            {login ? "Don't have an account? Sign up" : "Already have an account? Login"}
          </button>
        </div >
        < Fooddeliveryfooter/>
      </div>
    </>
  );
};

export default Fooddelivery;
