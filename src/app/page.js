"use client";

import { useEffect, useState } from "react";
import CustomerHeader from "@/app/_components/CustomerHeader";
import Fooddeliveryfooter from "./_components/fooddeliveryfooter";
import { useRouter } from "next/navigation";
import FoodItemList from "./_components/FoodItemList";

export default function Home() {
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState("");
  const [searchText, setSearchText] = useState("");
  const [restaurants, setRestaurants] = useState([]);
  const [error, setError] = useState("");
  const router = useRouter()
  
  useEffect(() => {
    setCities(["Karachi", "Lahore", "Islamabad", "Peshawar"]);
    fetchRestaurants(); // fetch all by default
  }, []);

  const fetchRestaurants = async (city = "", food = "") => {
    try {
      let url = "/api/customer";
      const params = [];

      if (city) params.push(`location=${city}`);
      else if (food) params.push(`food=${food}`); // only search by food if city is empty

      if (params.length > 0) url += `?${params.join("&")}`;

      const res = await fetch(url);
      const data = await res.json();

      if (data.success) {
        setRestaurants(data.result);
        setError(data.result.length === 0 ? "No data found." : "");
      } else {
        setRestaurants([]);
        setError("API returned error.");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong.");
    }
  };

  const handleCityChange = (e) => {
    const city = e.target.value.toLowerCase();
    setSelectedCity(city);
    fetchRestaurants(city, searchText);
  };

  const handleSearchChange = (e) => {
    const text = e.target.value;
    setSearchText(text);
    fetchRestaurants(selectedCity, text);
  };

  return (
    <main>
      <CustomerHeader />
      <div className="main-page-banner">
        <h1>Food Delivery App</h1>

        <div className="input-wrapper">
          {/* Dropdown for city */}
          <select
            className="select-input"
            value={selectedCity}
            onChange={handleCityChange}
          >
            <option value="">All Cities</option>
            {cities.map((city, index) => (
              <option key={index} value={city.toLowerCase()}>
                {city}
              </option>
            ))}
          </select>

          {/* Search input */}
          <input
            type="text"
            className="search-input"
            placeholder="Enter food or Restaurant name"
            value={searchText}
            onChange={handleSearchChange}
          />
        </div>

        {error && <p className="error-text">{error}</p>}
      </div>

      {/* Restaurant list */}
      <div className="restaurant-list-container">
        {restaurants.map((rest) => (
          <div onClick={() => router.push(
              `/explore/${encodeURIComponent(rest.restaurantName.toLowerCase().replace(/\s+/g, '-'))}?id=${rest._id}`)} 
     key={rest._id} 
     className="restaurant-wrapper">
            <div className="heading-wrapper">
              <h3>{rest.restaurantName}</h3>
            </div>
            <div className="address-wrapper">
              <strong>Address:</strong>
              <span className="address">{rest.address}</span>
            </div>
            <div className="address-wrapper">
              <strong>Contact:</strong>
              <span className="address">{rest.contactNo}</span>
            </div>
            <div className="address-wrapper">
              <strong>Email:</strong>
              <span className="address">{rest.email}</span>
            </div>
          </div>
        ))}
      </div>

      <Fooddeliveryfooter />
    </main>
  );
}