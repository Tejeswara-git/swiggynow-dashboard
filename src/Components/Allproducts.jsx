import React, { useEffect, useState } from "react";
import { Apipath } from "../helpers/Apipath";

const Allproducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const productHandler = async () => {
      const firmId = localStorage.getItem("firmid");
      if (!firmId) {
        alert("Firm ID not found. Please add a firm first.");
        return;
      }
      try {
        const response = await fetch(`${Apipath}/product/getproduct/${firmId}`);
        const data = await response.json(); // Assuming data is an array of products
        if (response.ok) {
          setProducts(data.products || []);
          console.log(data);
        } else {
          console.error("Failed to fetch products:", data.message);
          setProducts([]);
        }
      } catch (error) {
        console.error(error);
        alert("An error occurred while fetching products.");
      }
    };
    productHandler();
  }, []);

  const handleDelete = async (productId) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        const response = await fetch(
          `${Apipath}/product/deleteproduct/${productId}`,
          {
            method: "DELETE",
          }
        );

        if (response.ok) {
          setProducts(products.filter((product) => product._id !== productId));
          alert("Product deleted successfully");
        } else {
          const data = await response.json();
          alert(`Failed to delete product: ${data.message || "Server error"}`);
        }
      } catch (error) {
        console.error("Error deleting product:", error);
        alert("An error occurred while deleting the product.");
      }
    }
  };
  return (
    <div>
      {products.length === 0 ? (
        <p>No products found</p>
      ) : (
        <table
          className="product-table"
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "20px",
            fontSize: "16px",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#f2f2f2" }}>
              <th
                style={{
                  border: "1px solid #ddd",
                  padding: "15px",
                  textAlign: "left",
                }}
              >
                Product Name
              </th>
              <th
                style={{
                  border: "1px solid #ddd",
                  padding: "8px",
                  textAlign: "left",
                }}
              >
                Price
              </th>
              <th
                style={{
                  border: "1px solid #ddd",
                  padding: "8px",
                  textAlign: "left",
                }}
              >
                Description
              </th>
              <th
                style={{
                  border: "1px solid #ddd",
                  padding: "8px",
                  textAlign: "left",
                }}
              >
                Bestseller
              </th>
              <th
                style={{
                  border: "1px solid #ddd",
                  padding: "8px",
                  textAlign: "left",
                }}
              >
                Image
              </th>
              <th
                style={{
                  border: "1px solid #ddd",
                  padding: "8px",
                  textAlign: "left",
                }}
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {products.map((item) => (
              <tr key={item._id}>
                <td style={{ border: "1px solid #ddd", padding: "15px" }}>
                  {item.ProductName}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "15px" }}>
                  {item.Price}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "15px" }}>
                  {item.description}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "15px" }}>
                  {item.Bestseller ? "Yes" : "No"}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "15px" }}>
                  {item.image && (
                    <img
                      src={`${Apipath}/uploads/${item.image}`}
                      alt={item.ProductName}
                      style={{
                        width: "50px",
                        height: "50px",
                        objectFit: "cover",
                      }}
                    />
                  )}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "15px" }}>
                  <button
                    onClick={() => handleDelete(item._id)}
                    style={{
                      backgroundColor: "#dc3545",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      cursor: "pointer",
                      borderRadius: "3px",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Allproducts;
