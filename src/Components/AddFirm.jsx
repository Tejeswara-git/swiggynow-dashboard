import React, { useState } from "react";
import { Apipath } from "../helpers/Apipath";
const AddFirm = () => {
  const [firmName, setFirmName] = useState("");
  const [area, setArea] = useState("");
  const [category, setCategory] = useState([]);
  const [region, setRegion] = useState([]);
  const [offer, setOffer] = useState("");
  const [image, setImage] = useState(null);

  const categorychange = (e) => {
    const selectedCategory = e.target.value;
    if (category.includes(selectedCategory)) {
      setCategory(category.filter((cat) => cat !== selectedCategory));
    } else {
      setCategory([...category, selectedCategory]);
    }
  };
  const regionchange = (e) => {
    const value = e.target.value;
    if (region.includes(value)) {
      setRegion(region.filter((reg) => reg !== value));
    } else {
      setRegion([...region, value]);
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("FirmName", firmName);
    formData.append("area", area);

    category.forEach((cat) => {
      formData.append("category[]", cat);
    });
    region.forEach((reg) => {
      formData.append("region[]", reg);
    });

    formData.append("offer", offer);
    formData.append("image", image);

    const logintoken = localStorage.getItem("token");

    try {
      const response = await fetch(`${Apipath}/firm/addfirm`, {
        method: "POST",
        headers: {
          token: logintoken,
        },
        body: formData,
      });
      const data = await response.json();

      if (response.ok) {
        alert("Firm Added Successfully");
        setFirmName("");
        setArea("");
        setCategory([]);
        setRegion([]);
        setOffer("");
        setImage(null);
        const firmid = data.firmId;
        const firmName = data.firmname;
        localStorage.setItem("firmid", firmid);
        localStorage.setItem("firmname", firmName);
      } else {
        alert(data.message || "Failed to add firm");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("An error occurred. Please try again.");
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
  };

  return (
    <div>
      <div className="addfirmsection">
        <h1>Add Firm</h1>
        <form className="tableform" onSubmit={handleSubmit}>
          <label>Firm Name</label>

          <input
            type="text"
            placeholder="Firm Name"
            value={firmName}
            onChange={(e) => setFirmName(e.target.value)}
          />
          <label>Area</label>
          <input
            type="text"
            placeholder="Area"
            value={area}
            onChange={(e) => setArea(e.target.value)}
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

          <div className="region-category-input">
            <label>Region</label>
            <div className="region-checked-conainer">
              <div className="region-checked-inp">
                <label>South-indian</label>
                <input
                  type="checkbox"
                  onChange={regionchange}
                  value="south-indian"
                  checked={region.includes("south-indian")}
                />
              </div>
              <div className="region-checked-inp">
                <label>North-indian</label>
                <input
                  type="checkbox"
                  onChange={regionchange}
                  value="north-indian"
                  checked={region.includes("north-indian")}
                />
              </div>
              <div className="region-checked-inp">
                <label>Chinese</label>
                <input
                  type="checkbox"
                  onChange={regionchange}
                  value="chinese"
                  checked={region.includes("chinese")}
                />
              </div>
              <div className="region-checked-inp">
                <label>Bakery</label>
                <input
                  type="checkbox"
                  onChange={regionchange}
                  value="bakery"
                  checked={region.includes("bakery")}
                />
              </div>
            </div>
          </div>

          <label>Offer</label>
          <input
            type="text"
            placeholder="Offer"
            value={offer}
            onChange={(e) => setOffer(e.target.value)}
          />
          <label>Image</label>
          <input type="file" placeholder="Image" onChange={handleImageChange} />
          <button className="btn-submit" type="submit">
            ADD FIRM
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddFirm;
