"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const FooddeliverySignup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [restaurantName, setRestaurantName] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [contactNo, setContactNo] = useState("");
  const [error, setError] = useState("");

  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Clear previous error

    // Validation
    if (
      !email ||
      !password ||
      !confirmPassword ||
      !restaurantName ||
      !city ||
      !address ||
      !contactNo
    ) {
      setError("⚠️ Please fill in all fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("⚠️ Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("⚠️ Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("⚠️ Password and Confirm Password do not match.");
      return;
    }

    if (!/^\d+$/.test(contactNo)) {
      setError("⚠️ Contact number should contain digits only.");
      return;
    }

    // API Call
    let response = await fetch("http://localhost:3000/api/food", {
      method: "POST",
      body: JSON.stringify({
        email,
        password,
        restaurantName,
        city,
        address,
        contactNo,
      }),
    });

    response = await response.json();
    console.log(response);

    if (response.success) {
      const { result } = response;
      delete result.password;
      localStorage.setItem("resturentUser", JSON.stringify(result));
      router.push("/food-delivery/dashboard");
    } else {
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <>
      <h3>Signup Component</h3>
      <form onSubmit={handleSubmit}>
        {error && (
          <p style={{ color: "red", marginBottom: "10px" }}>
            {error}
          </p>
        )}

        <div className="input-wrapper">
          <input
            className="input-field"
            type="text"
            placeholder="Enter email id"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-wrapper">
          <input
            className="input-field"
            type="password"
            placeholder="Enter the password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="input-wrapper">
          <input
            className="input-field"
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <div className="input-wrapper">
          <input
            className="input-field"
            type="text"
            placeholder="Enter restaurant name"
            value={restaurantName}
            onChange={(e) => setRestaurantName(e.target.value)}
          />
        </div>

        <div className="input-wrapper">
          <input
            className="input-field"
            type="text"
            placeholder="Enter city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>

        <div className="input-wrapper">
          <input
            className="input-field"
            type="text"
            placeholder="Enter full address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </div>

        <div className="input-wrapper">
          <input
            className="input-field"
            type="text"
            placeholder="Enter contact no."
            value={contactNo}
            onChange={(e) => setContactNo(e.target.value)}
          />
        </div>

        <div className="input-wrapper">
          <button className="button" type="submit">
            Signup
          </button>
        </div>
      </form>
    </>
  );
};

export default FooddeliverySignup;
