import React, { useState } from "react";
import { Apipath } from "../helpers/Apipath";

const Addproducts = () => {
  const [productName, setProductName] = useState("");
  const [price, setprice] = useState("");
  const [category, setcategory] = useState([]);
  const [bestseller, setbestseller] = useState(false);
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
  };

  const handleBestSeller = (event) => {
    const value = event.target.value === "true";
    setbestseller(value);
  };

  const categorychange = (e) => {
    const selectedCategory = e.target.value;
    if (category.includes(selectedCategory)) {
      setcategory(category.filter((cat) => cat !== selectedCategory));
    } else {
      setcategory([...category, selectedCategory]);
    }
  };

  const handleproductsubmit = async (e) => {
    e.preventDefault();

    const firmId = localStorage.getItem("firmid");
    if (!firmId) {
      alert("Firm ID not found. Please add a firm first.");
      return;
    }

    const formData = new FormData();
    formData.append("ProductName", productName);
    formData.append("Price", price);
    formData.append("description", description);
    formData.append("Bestseller", bestseller);
    formData.append("image", image);

    category.forEach((cat) => {
      formData.append("category", cat);
    });

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${Apipath}/product/addproduct/${firmId}`, {
        method: "POST",
        headers: {
          token: token,
        },
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        alert("Product Added Successfully");
        setProductName("");
        setprice("");
        setcategory([]);
        setbestseller(false);
        setDescription("");
        setImage(null);
        document.getElementById("image-input").value = null; // Reset file input
      } else {
        alert(`Failed to add product: ${data.message || "Unknown error"}`);
      }
    } catch (error) {
      console.error("Error submitting product:", error);
      alert("An error occurred while adding the product.");
    }
  };
  return (
    <form onSubmit={handleproductsubmit}>
      <div className="addfirmsectionadd">
        <h1>Add Product</h1>
        <div className="tableformadd">
          <label>Product Name</label>
          <input
            type="text"
            placeholder="Product Name"
            onChange={(e) => setProductName(e.target.value)}
            value={productName}
          />
          <label>Price</label>
          <input
            type="text"
            placeholder="Price" // type="number" would be better here
            onChange={(e) => setprice(e.target.value)}
            value={price}
          />
          <div className="category-input">
            <label>Category</label>
            <div className="checked-conainer">
              <div className="checked-inp">
                <label>Veg</label>
                <input
                  type="checkbox"
                  onChange={categorychange}
                  value="veg"
                  checked={category.includes("veg")}
                />
              </div>
              <div className="checked-inp">
                <label>Non Veg</label>
                <input
                  type="checkbox"
                  onChange={categorychange}
                  value="non-veg"
                  checked={category.includes("non-veg")}
                />
              </div>
            </div>
          </div>
          <label>Image</label>
          <input
            id="image-input"
            type="file"
            placeholder="Image"
            onChange={handleImageChange}
          />

          <div className="bestseller-container">
            <label>BESTSELLER</label>
            <div className="bestseller-input">
              <label>YES</label>
              <input
                type="radio"
                onChange={handleBestSeller}
                checked={bestseller === true}
                value="true"
              />
              <label>NO</label>
              <input
                type="radio"
                onChange={handleBestSeller}
                checked={bestseller === false}
                value="false"
              />
            </div>
          </div>

          <label>Description</label>
          <input
            type="text"
            placeholder="Description"
            onChange={(e) => setDescription(e.target.value)}
            value={description}
          />
        </div>
        <button type="submit">Add Product</button>
      </div>
    </form>
  );
};

export default Addproducts;
