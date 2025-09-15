import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";


function ProductCard({ product }) {
   const dispatch = useDispatch();

  return (
    
      <div className="card bg-base-100 w-60 shadow-sm m-2">
        <figure>
          <img
            src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title  ">{product.title}</h2>
          <h5 className="text-bold  font-[600] ">
            ${product.price}
            <span className="line-through pl-3 font-[400] dark:text-black-400/25 ">
              $400
            </span>
          </h5>

          <div className="card-actions justify-center flex flex-wrap">
            <button className="btn btn-primary flex " onClick={()=>dispatch(addToCart(product) )}>Add Cart</button>
            <button className="btn btn-success flex text-white">Buy Now</button>
          </div>
        </div>
      </div>
  
  );
}

export default ProductCard;
