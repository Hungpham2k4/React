import React from "react";
import type { IProductDetail } from "./Ex02";

export default function ComponentEx2({id, name, price, quantity}: IProductDetail) {
  return (
    <div>
      <p>Id: {id}</p>
      <p>Name: {name}</p>
      <p>Price: {price}</p>
      <p>Quantity: {quantity}</p>
    </div>
  );
}
