"use client";
import Foooddeliveryheader from "../../_components/fooddeliveryheader";
import "../../food-delivery/style.css";
import Addfooditem from "../../_components/addfooditem";
import FoodItemList from "../../_components/FoodItemList";
import { useState } from "react";

const Dashboard = () => {
  const [addItem, setAdditem] = useState(false);

  return (
    <div>
      <Foooddeliveryheader />

      <div className="dashboard-buttons">
        <button onClick={() => setAdditem(true)}>Add Food</button>
        <button onClick={() => setAdditem(false)}>Dashboard</button>
      </div>

      <div className="dashboard-content">
        {addItem ? <Addfooditem  /> : <FoodItemList/>}
      </div>
    </div>
  );
};

export default Dashboard;
