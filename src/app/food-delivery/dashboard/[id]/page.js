'use client';

import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";

const EditFoodItem = () => {
  const router = useRouter();
  const params = useParams();
  const id = params?.id;

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [imgPath, setImgPath] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      handleLoadFoodItem();
    }
  }, [id]);

  const handleLoadFoodItem = async () => {
    try {
      const response = await fetch(`http://localhost:3000/api/food/foods/edit/${id}`);
      const data = await response.json();

      if (data.success) {
        const item = data.result;
        setName(item.name || "");
        setPrice(item.price || "");
        setImgPath(item.img_path || "");
        setDescription(item.description || "");
      } else {
        console.error("Failed to fetch food item");
      }
    } catch (err) {
      console.error("Error loading food item:", err.message);
    }
  };

  const handleEditfooditem = async () => {
    if (!name || !price || !imgPath || !description) {
      setError(true);
      return;
    }

    setError(false);
    setLoading(true);

    const updatedData = {
      name,
      price,
      img_path: imgPath,
      description,
    };

    try {
      const response = await fetch(`http://localhost:3000/api/food/foods/edit/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedData),
      });

      const result = await response.json();

      if (result.success) {
        console.log("Food item updated successfully:", result.result);
        // Optionally redirect or show success message
        router.push('../dashboard/');
      } else {
        console.error("Failed to update food item:", result.message);
      }
    } catch (error) {
      console.error("Error during update:", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>Edit Food Item</h1>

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

      <div className="input-wrapper">
        <input
          type="text"
          className="input-field"
          placeholder="Enter image URL"
          value={imgPath}
          onChange={(e) => setImgPath(e.target.value)}
        />
        {error && !imgPath && <span className="error-text">Please enter a valid image URL</span>}

        {imgPath && (
          <div style={{ marginTop: "10px" }}>
            <img src={imgPath} alt="Food Preview" width="200" />
          </div>
        )}
      </div>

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
        <button className="button" onClick={handleEditfooditem} disabled={loading}>
          {loading ? "Updating..." : "Update Food"}
        </button>
      </div>

      <div className="input-wrapper">
        <button className="button" onClick={() => router.push('../dashboard/')}>Back to Food item list</button>
      </div>
    </div>
  );
};

export default EditFoodItem;
