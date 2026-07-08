import React from "react";
import products from "../product";

function Image({ index }) {
  return (
    <img
      src={products[index]?.image}
      alt={products[index]?.name}
      className="card-img-top"
      style={{ height: "220px", objectFit: "cover", borderRadius: "12px 12px 0 0" }}
    />
  );
}

export default Image;
