import React from 'react'
import Cart from './Cart'
import { useDispatch, useSelector } from 'react-redux'
import { clearCart } from '../features/cart/cartSlice';


function CartItemList() {
   const dispatch = useDispatch();
   const { items , totalQty ,totalPrice } = useSelector ( (state) => state.cart);
   
  return (
    <div className='container mx-auto px-4 mt-10'>
       <h5 className='font-bold'>your cart </h5>
      {items.length == 0 && <p>your cart is emty </p> }
       {items.map((Product)=>(
            <Cart key={Product.id} Product={Product}  />
       ))}

       <h5>Total Qty : {totalQty}</h5>
         <h3>Total Qty : {totalPrice}</h3>
        <button className='btn' onClick={()=> dispatch(clearCart())}>clearCart</button>
    </div>
  )
}

export default CartItemList
