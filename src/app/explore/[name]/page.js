'use client';

import CustomerHeader from "@/app/_components/CustomerHeader";
import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";

const Page = () => {
  const [restaurantDetails, setRestaurantDetails] = useState(null);
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Safely get params
  const params = useParams();
  const name = params?.name ? decodeURIComponent(params.name) : '';
  
  // Get searchParams
  const searchParams = useSearchParams();
  const id = searchParams.get('id');

  useEffect(() => {
    const loadRestaurantDetails = async () => {
      try {
        if (!id) {
          throw new Error("Restaurant ID not found");
        }

        const response = await fetch(`/api/customer/${id}`);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.success) {
          setRestaurantDetails(data.details);
          setFoodItems(data.foodItems || []);
        } else {
          throw new Error(data.message || "Failed to load restaurant details");
        }
      } catch (err) {
        setError(err.message || "Something went wrong. Please try again later.");
        console.error("API Error:", err);
      } finally {
        setLoading(false);
      }
    };

    loadRestaurantDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="page-container">
        <CustomerHeader />
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading restaurant information...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-container">
        <CustomerHeader />
        <div className="error-state">
          <h3>Error Loading Restaurant</h3>
          <p>{error}</p>
          <button 
            className="retry-button"
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <CustomerHeader />
      
      <div className="restaurant-page-banner">
        <h1>{name}</h1>
        
        {restaurantDetails && (
          <div className="restaurant-details">
            <div className="contact-section">
              <h2>Contact Information</h2>
              <p><strong>Phone:</strong> {restaurantDetails.contactNo}</p>
              <p><strong>Email:</strong> {restaurantDetails.email}</p>
              <p><strong>Address:</strong> {restaurantDetails.address}</p>
            </div>
          </div>
        )}

        <div className="menu-section">
          <h2>Menu Items</h2>
          {foodItems.length > 0 ? (
            <div className="food-items-grid">
              {foodItems.map((item) => (
                <div key={item._id} className="food-item-card">
                  <h3>{item.name}</h3>
                  <p className="price">${item.price?.toFixed(2)}</p>
                  {item.description && (
                    <p className="description">{item.description}</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="no-items">No menu items available</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Page;