import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Shop from '../pages/shop';
import Home from '../pages/home';
import Cart from '../pages/cart';
import Detail from '../pages/detail';
const Menu = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/detail" element={<Detail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default Menu;