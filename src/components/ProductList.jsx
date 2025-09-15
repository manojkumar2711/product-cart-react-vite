import React from "react"; 
import ProductCard from "./ProductCard";

function ProductList() {
  const dummyProducts = [
    {
      id: 1,
      title: "iPhone 15",
      price: 999,
      image: "https://via.placeholder.com/150",
    },
    {
      id: 2,
      title: "MacBook Pro",
      price: 1999,
      image: "https://via.placeholder.com/150",
    },
    {
      id: 3,
      title: "AirPods Pro",
      price: 249,
      image: "https://via.placeholder.com/150",
    },
  ];

  return (
    <div className="container mx-auto px-4 mt-10">
      <h1 className="card-title ">Product List </h1>

      <div className="flex flex-wrap mt-2">
        {dummyProducts.map((p)=> 

        <ProductCard key={p.id} product={p} />
        ) }
      </div>
    </div>
  );
}

export default ProductList;
