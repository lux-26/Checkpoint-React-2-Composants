import React from "react";
import products from "../product";

function Description({ index }) {
  return <>{products[index]?.description}</>;
}

export default Description;
