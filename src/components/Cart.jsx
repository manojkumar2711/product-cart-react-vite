import React from "react";
import { useDispatch } from "react-redux";
import { increaseQty , decreaseQty , removeFromCart } from "../features/cart/cartSlice";

function Cart({ Product }) {
  const dispatch = useDispatch();

  return (
    <>
      <div className="card w-80 md:w-96 bg-base-100 card-xs shadow-sm mb-2">
        <div className="card-body">
          <div className="grid grid-cols-2  md:grid-cols-[2fr_5fr_2fr]  grid-cols-[2fr_2fr_2fr]">
            <figure>
              <img
                className="w-[80px] h-[80px] rounded-lg"
                src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
                alt="Movie"
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title text-base font-[600]">
                {Product.title}
              </h2>
              <p>${Product.price}</p>
            </div>
            <div >
              <div className="flex justify-between">
                    <h4 className="text-base font-[600]  inline">${Product.price}</h4>  
      
               <button className="btn btn-outline btn-error w-[25px] h-[25px] pr-2 pl-2 ml-auto" onClick={() =>dispatch(removeFromCart(Product.id))  }>
                  x
                </button>
              </div>
             
              
              <div className="flex items-center gap-3 mt-3">
                <button className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300" onClick={()=> dispatch(decreaseQty(Product))}>
                  -
                </button>
                <span className="px-4 py-1 border rounded">{Product.qty}</span>
                <button className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300" onClick={()=>dispatch(increaseQty(Product))}>
                  +
                </button>
              </div>


            </div>
           
          </div>
        </div>
      </div>
    </>
  );
}

export default Cart;
