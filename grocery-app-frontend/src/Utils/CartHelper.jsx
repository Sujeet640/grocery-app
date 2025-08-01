// utils/cartHelpers.js

import axios from "axios";
import { Url } from "../BaseUrl/Url";

export const addToGuestCart = (product) => {
  const token = localStorage.getItem("token");
  if (token) return; // Don't add if user is logged in

  let cart = JSON.parse(localStorage.getItem("guest_cart")) || [];

  const existing = cart.find(item => item.productId === product.productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("guest_cart", JSON.stringify(cart));
  window.dispatchEvent(new Event("cartUpdated")); // Sync with other tabs/components
};


export const addToUserCart = async (product, token) => {
  try {
    const decodedToken = JSON.parse(atob(token.split(".")[1]));
    // console.log("🧠 Decoded token:", decodedToken);

    const userId = decodedToken._id || decodedToken.id || decodedToken.userId;

    if (!userId) {
      throw new Error("❌ userId not found in token payload");
    }

    const payload = {
      userId,
      cartItems: [product],
    };

    // console.log("🚀 Sending to backend:", payload);

    const response = await axios.post(`${Url}api/carts/add-cart`, payload, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    // console.log("✅ Product added to user cart:", response.data);
    window.dispatchEvent(new Event("cartUpdated"));
  } catch (error) {
    console.error("❌ Error adding product to user cart:", error.message);
  }
};





