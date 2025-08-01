import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
// import Category from "./Pages/Category";
import Farmers from "./Pages/Farmers";
import About from "./Pages/About";

import Login from "./Pages/Login";
import Singup from "./Pages/Singup";
import VegetableCategory from "./categoryPage/VegetableCategory";
import AllProduct from "./Pages/AllProduct";
import ProductDetail from "./Pages/ProductDetail";
import AddToCart from "./Pages/AddToCart";
import Address from "./Pages/Address";
import Contexts from "./ContextApi/Contexts";
import MyOrder from "./Pages/MyOrder";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Contexts>

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Farmers />} />
        <Route path="/about-us" element={<About/>}/>
        <Route path="/products" element={<AllProduct/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<Singup/>}/>
        <Route path="/add-to-cart" element={<AddToCart/>}/>
        <Route path='/address-detail' element={<Address/>}/>
        <Route path="/product-detail/:id" element={<ProductDetail/>}/>
        <Route path="/products/:categoryName" element={<VegetableCategory/>}/>
        <Route path="/my-order" element={<MyOrder/>}/>
      </Routes>
    </BrowserRouter>
    </Contexts>
   </StrictMode>
);
