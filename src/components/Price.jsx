import React from "react";
import products from "../product";

function Price({ index }) {
  return <>{products[index]?.price}</>;
}

export default Price;
