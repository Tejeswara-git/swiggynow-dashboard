import React from "react";

const SIdebar = ({
  showaddfirmhandle,
  showaddproducthandle,
  showallproductshandle,
}) => {
  return (
    <div>
      <div className="sidebarsection">
        <ul>
          <li onClick={showaddfirmhandle}>Add Firm</li>
          <li onClick={showaddproducthandle}>Add Product</li>
          <li onClick={showallproductshandle}>All Products</li>
        </ul>
      </div>
    </div>
  );
};

export default SIdebar;
