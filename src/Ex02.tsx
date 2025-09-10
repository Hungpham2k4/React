import React, { useState } from "react";
import ComponentEx2 from "./ComponentEx2";

export interface IProductDetail {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

function Ex02() {
  const [products, setProducts] = useState<IProductDetail[]>([
    {
      id: 1,
      name: "Coca Cola",
      price: 1000,
      quantity: 10,
    },
    {
      id: 2,
      name: "Coca Cola",
      price: 1000,
      quantity: 10,
    },
    {
      id: 3,
      name: "Coca Cola",
      price: 1000,
      quantity: 10,
    },
  ]);
  return (
    <>
      <div>Thông tin sản phẩm</div>
      {products && products.length > 0 && products.map((product: IProductDetail) => {
        return <ComponentEx2 key={product.id} id={product.id} name={product.name} price={product.price} quantity={product.quantity}/>
      })}
     
    </>
  );
}

export default Ex02;
