import React from "react";
import products from "../product";

function Name({ index }) {
  return <>{products[index]?.name}</>;
}

export default Name;
