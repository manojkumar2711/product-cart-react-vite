import React from 'react'
import Navbar from '../components/Navbar'
import ProductList from '../components/ProductList'
import CartItemList from '../components/CartItemList'

function Home() {
  return (
   <>
    <Navbar/>

    <ProductList/> 
    <CartItemList/>
   </>
  )
}

export default Home
