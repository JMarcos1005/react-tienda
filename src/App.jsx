import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import Home from "./pages/Home/Home"
import Products from "./pages/Products/Products"
import Cart from "./pages/Cart/Cart"
import Returns from "./pages/Returns/Returns"
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Products />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/returns" element={<Returns />} />

      </Routes>

    </BrowserRouter>
  )
}

export default App
