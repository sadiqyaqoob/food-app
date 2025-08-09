import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const FoodItemList = () => {
  const [foodItem, setfoodItem] = useState([]);
  const router = useRouter()
  useEffect(() => {
    loadfooditem();
  }, []);

  const loadfooditem = async () => {
    const resturentdata = JSON.parse(localStorage.getItem("resturentUser"));
    if (!resturentdata || !resturentdata._id) {
      alert("Restaurant user not found");
      return;
    }

    let resto_id = resturentdata._id;
    let response = await fetch("http://localhost:3000/api/food/foods/" + resto_id);
    response = await response.json();

    if (response.success) {
      setfoodItem(response.result);
    } else {
      alert("Food item list not loaded");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this item?");
    if (!confirmDelete) return;

    try {
      const response = await fetch(`http://localhost:3000/api/food/foods?id=${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (data.success) {
        alert("Deleted Successfully!");
        loadfooditem(); // Refresh list
      } else {
        alert("Delete failed: " + data.message);
      }
    } catch (err) {
      console.error("Delete error:", err);
      alert("Something went wrong while deleting");
    }
  };

  return (
    <div>
      <h1>Food</h1>
      <table>
        <thead>
          <tr>
            <td>S.N</td>
            <td>Name</td>
            <td>Price</td>
            <td>Description</td>
            <td>Image</td>
            <td>Operation</td>
          </tr>
        </thead>
        <tbody>
          {foodItem.length > 0 ? (
            foodItem.map((item, key) => (
              <tr key={item._id || key}>
                <td>{key + 1}</td>
                <td>{item.name}</td>
                <td>{item.price}</td>
                <td>{item.description}</td>
                <td>
                  <img
                    src={item.img_path || "https://dummyimage.com/50x50/cccccc/000000.png&text=No+Img"}
                    width="50"
                    alt="food"
                  />
                </td>
                <td>
                  <button onClick={() => handleDelete(item._id)}>Delete</button>
                  <button onClick={()=>router.push('dashboard/'+item._id)}>Edit</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No food items found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default FoodItemList;
