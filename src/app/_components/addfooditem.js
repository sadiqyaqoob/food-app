import { useRouter } from "next/router";
import { useState } from "react";

const Addfooditem = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState(false);

  const handlefooditem = async () => {
    if (!name || !price || !image || !description) {
      setError(true);
      return false;
    } else {
      setError(false);
    }
    
    let resto_id;
    const restaurantData = JSON.parse(localStorage.getItem("resturentUser"));
    if (restaurantData) {
      resto_id = restaurantData._id;
    }

    try {
      const response = await fetch("http://localhost:3000/api/food/foods", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          price,
          img_path: image,
          description,
          resto_id
        })
      });

      const data = await response.json();

      if (data.success) {
        alert("✅ Food item added!");
        // Optionally reset form
        setName("");
        setPrice("");
        setImage("");
        setDescription("");
      } else {
        alert("❌ Failed to add food item");
      }
    } catch (err) {
      console.error("Error submitting food item:", err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="container">
      <h1>Add New Food Item</h1>

      {/* Name Field */}
      <div className="input-wrapper">
        <input
          type="text"
          className="input-field"
          placeholder="Enter food name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {error && !name && <span className="error-text">Please enter a valid name</span>}
      </div>

      {/* Price Field */}
      <div className="input-wrapper">
        <input
          type="text"
          className="input-field"
          placeholder="Enter price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        {error && !price && <span className="error-text">Please enter a valid price</span>}
      </div>

      {/* Image Field */}
      <div className="input-wrapper">
        <input
          type="text"
          className="input-field"
          placeholder="Enter image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        {error && !image && <span className="error-text">Please enter a valid image URL</span>}
      </div>

      {/* Description Field */}
      <div className="input-wrapper">
        <input
          className="input-field"
          placeholder="Enter description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        {error && !description && <span className="error-text">Please enter a valid description</span>}
      </div>

      <div className="input-wrapper">
        <button className="button" onClick={handlefooditem}>Add Food</button>
      </div>
    </div>
  );
};

export default Addfooditem;
