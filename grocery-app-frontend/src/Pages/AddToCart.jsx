import React, { useContext, useEffect, useState } from "react";
import Header from "../Common/Header";
import Footer from "../Common/Footer";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClose, faLeftLong } from "@fortawesome/free-solid-svg-icons";
import { loginContext } from "../ContextApi/Contexts";
import axios from "axios";
import { Url } from "../BaseUrl/Url";
import { addToGuestCart } from "../Utils/CartHelper";

export default function AddToCart() {
  const [allAddresses, setAllAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [showAddress, setShowAddress] = useState(false);
  const [guestCart, setGuestCart] = useState([]);
  const [userCart, setUserCart] = useState([]);
  let [price, setprice] = useState(0);
  let [gstPrice, setGstPrice] = useState(0);
  let [finalPrice, setFinalPrice] = useState(0);
  const [paymentType, setPaymentType] = useState("COD");
  let navigate = useNavigate()
  const handlePaymentChange = (e) => {
    setPaymentType(e.target.value);
    console.log("Selected payment method:", e.target.value);
  };

  const { token } = useContext(loginContext);

  // Load guest cart from localStorage
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("guest_cart")) || [];
    setGuestCart(storedCart);
  }, []);

  // Fetch user cart after login

  let fetchCartItem = () => {
    if (!token) return;

    try {
      const decodedToken = JSON.parse(atob(token.split(".")[1]));
      const userId = decodedToken._id || decodedToken.id || decodedToken.userId;

      axios
        .get(`${Url}api/carts/view-cart/${userId}`)
        .then((res) => res.data)
        .then((final) => {
          // setprice
          const totalPrice = final.cartItems.reduce((acc, item) => {
            return acc + (item.offerPrice || 0); // use offerPrice
          }, 0);
          const gst = Math.round(totalPrice * 0.18);
          const total = totalPrice + gst;
          setGstPrice(gst);
          setFinalPrice(total);

          setprice(totalPrice);
          setUserCart(final.cartItems || []);
          // localStorage.removeItem("guest_cart");
          // addToGuestCart([]);
        })
        .catch((error) => {
          console.error("Error fetching user cart:", error);
        });
    } catch (error) {
      console.error("Token decoding failed:", error);
    }
  };

  useEffect(() => {
    fetchCartItem();
  }, [token]);

  // Determine which cart to display
  const cartToDisplay = Array.isArray(token ? userCart : guestCart)
    ? token
      ? userCart
      : guestCart
    : [];

  // Get total quantity
  const getTotalQuantity = () =>
    Array.isArray(cartToDisplay)
      ? cartToDisplay.reduce((total, item) => total + item.quantity, 0)
      : 0;

  const DeleteCartItems = (productId) => {
    const decodedToken = JSON.parse(atob(token.split(".")[1]));
    const userId = decodedToken._id || decodedToken.id || decodedToken.userId;

    axios
      .delete(`${Url}api/carts/delete-cart`, {
        params: { userId, productId },
      })
      .then((res) => {
        fetchCartItem();
        // console.log("✅ Deleted:", res.data);
        window.dispatchEvent(new Event("cartUpdated")); // Refresh header count
      })
      .catch((err) => {
        console.error("❌ Error deleting:", err);
      });
  };

  const beforeLoginDelete = (productId) => {
    const cart = JSON.parse(localStorage.getItem("guest_cart")) || [];
    const updatedCart = cart.filter((item) => item.productId !== productId);

    localStorage.setItem("guest_cart", JSON.stringify(updatedCart));
    setGuestCart(updatedCart);

    window.dispatchEvent(new Event("cartUpdated"));
  };

  useEffect(() => {
    if (!token) return;
    const decoded = JSON.parse(atob(token.split(".")[1]));
    const userId = decoded._id || decoded.id || decoded.userId;
    axios
      .get(`${Url}api/address/get-address/${userId}`)
      .then((res) => res.data)
      .then((final) => {
        if (final?.addresses?.length > 0) {
          setAllAddresses(final.addresses);
          setSelectedAddress(final.addresses[0]); // Show first address initially
        }

        // console.log(final);
      });
  }, [token]);

  const OrderButton = async (event) => {
    event.preventDefault();

    if (!token) {
      alert("Please login before placing an order.");
      return;
    }

    const decodedToken = JSON.parse(atob(token.split(".")[1]));
    const userId = decodedToken._id || decodedToken.id || decodedToken.userId;

    if (!selectedAddress) {
      alert("please select address")
      return;
    }

    // ✅ Validation
    if (!userCart.length || !finalPrice || !paymentType) {
      alert("❌ Please complete all fields before placing the order.");
      return;
    }

    // ✅ Ensure each item has a price
    const itemsWithPrice = userCart.map((item, index) => {
      // console.log(`Item ${index + 1}:`, item); // 🔍 log each item
      return {
        productId: item.productId,
        productName: item.productName,
        quantity: item.quantity,
        price: item.productPrice,
        offerPrice: item.offerPrice,
        productImage:item.productImage
      };
    });

    const orderData = {
      userId,
      items: itemsWithPrice,
      amount: finalPrice,
      address: selectedAddress,
      paymentType,
    };

    console.log("🚀 Sending Order:", orderData);

    try {
      const response = await axios.post(
        `${Url}api/order/create-order`,
        orderData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("✅ Order placed:", response.data);
      alert("Order placed successfully!");
      // setUserCart([]);
      // Optionally clear cart or redirect
      navigate('/my-order')
    } catch (err) {
      console.error("❌ Order error:", err);
      alert("Failed to place order.");
    }
  };

  return (
    <>
      <Header />
      {/* <form action="" onSubmit={}> */}
        <div className="flex flex-col md:flex-row py-16 max-w-6xl w-full px-6 mx-auto">
          <div className="flex-1 max-w-4xl">
            <h1 className="text-3xl font-medium mb-6">
              Shopping Cart{" "}
              <span className="text-sm text-green-500">
                {getTotalQuantity()} Items
              </span>
            </h1>

            <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3">
              <p className="text-left">Product Details</p>
              <p className="text-center">Subtotal</p>
              <p className="text-center">Action</p>
            </div>

            {cartToDisplay.map((cart, index) => (
              <div
                key={index}
                className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 items-center text-sm md:text-base font-medium pt-3"
              >
                <div className="flex items-center md:gap-6 gap-3">
                  <div className="cursor-pointer w-24 h-24 flex items-center justify-center border border-gray-300 rounded">
                    <img
                      className="max-w-full h-full object-cover"
                      src={cart.productImage}
                      alt={cart.productName}
                    />
                  </div>
                  <div>
                    <p className="hidden md:block font-semibold">
                      {cart.productName}
                    </p>
                    <div className="font-normal text-gray-500/70">
                      <div className="flex items-center">
                        <p>Qty: {cart.quantity}</p>
                        
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-center">
                  ₹ {cart.offerPrice * cart.quantity}
                </p>
                {!token ? (
                  <button
                    className="cursor-pointer mx-auto"
                    onClick={() => beforeLoginDelete(cart.productId)}
                  >
                    <FontAwesomeIcon icon={faClose} />
                  </button>
                ) : (
                  <button
                    className="cursor-pointer mx-auto"
                    onClick={() => DeleteCartItems(cart.productId)}
                  >
                    <FontAwesomeIcon icon={faClose} />
                  </button>
                )}
              </div>
            ))}

            <NavLink to={"/"}>
              <button className="group cursor-pointer flex items-center mt-8 gap-2 text-green-500 font-medium">
                <FontAwesomeIcon icon={faLeftLong} />
                Continue Shopping
              </button>
            </NavLink>
          </div>

          {/* Right Section - Order Summary */}
          <div className="max-w-[400px] w-full h-[550px] bg-gray-100/40 p-5 max-md:mt-16 border border-gray-300/70">
            <h2 className="text-xl md:text-xl font-medium">Order Summary</h2>
            <hr className="border-gray-300 my-5" />

            <div className="mb-6">
              <p className="text-sm font-medium uppercase">Delivery Address</p>
              <div className="relative flex gap-4 items-start mt-2">
                <div className="text-gray-500 w-[72%]">
                  {selectedAddress ? (
                    <>
                      {selectedAddress.firstName} {selectedAddress.lastName},{" "}
                      {selectedAddress.street}, {selectedAddress.city},{" "}
                      {selectedAddress.state} - {selectedAddress.zipcode},{" "}
                      {selectedAddress.country},{/* <br /> */}
                      Phone: {selectedAddress.phone}
                      <br />
                      Email: {selectedAddress.email}
                    </>
                  ) : (
                    "No address selected"
                  )}
                </div>

                <button
                  onClick={() => setShowAddress(!showAddress)}
                  className="text-green-500 hover:underline text-[14px] cursor-pointer"
                >
                  {selectedAddress ? "Change" : "Add Address"}
                </button>

                {showAddress && (
                  <div className="absolute top-12 left-0 py-1 bg-white border border-gray-300 text-sm w-full z-10 shadow-lg rounded">
                    {allAddresses.length > 0 ? (
                      allAddresses.map((addr, index) => (
                        <p
                          key={index}
                          onClick={() => {
                            setSelectedAddress(addr);
                            setShowAddress(false);
                          }}
                          className="text-gray-500 p-2 hover:bg-gray-100 cursor-pointer"
                        >
                          {addr.firstName} {addr.lastName}, {addr.street},{" "}
                          {addr.city}, {addr.state} - {addr.zipcode},{" "}
                          {addr.country}
                          <br />
                          Email: {addr.email}
                          <br />
                          Phone: {addr.phone}
                        </p>
                      ))
                    ) : (
                      <p className="text-gray-500 p-2">No address available</p>
                    )}

                    <NavLink
                      to={token ? "/address-detail" : "#"}
                      onClick={(e) => {
                        if (!token) {
                          e.preventDefault(); // Block navigation if not logged in
                          return;
                        }
                        setShowAddress(false);
                      }}
                    >
                      <p
                        className={`text-indigo-500 text-center cursor-pointer p-2 hover:bg-indigo-500/10 border-t ${
                          !token ? "opacity-50 cursor-not-allowed" : ""
                        }`}
                      >
                        + Add New Address
                      </p>
                    </NavLink>
                  </div>
                )}
              </div>
            </div>

            <p className="text-sm font-medium uppercase mt-6">Payment Method</p>

            <select
              className="w-full border border-gray-300 bg-white px-3 py-2 mt-2 outline-none mb-5"
              value={paymentType}
              onChange={handlePaymentChange}
            >
              <option value="COD">Cash On Delivery</option>
              <option value="Online">Online Payment</option>
            </select>

            <hr className="border-gray-300" />

            <div className="text-gray-500 mt-4 space-y-2">
              <p className="flex justify-between">
                <span>Price</span>
                <span>₹ {price}</span>
              </p>
              <p className="flex justify-between">
                <span>Shipping Fee</span>
                <span className="text-green-600">Free</span>
              </p>
              <p className="flex justify-between">
                <span>Tax (2%)</span>
                <span>₹ {gstPrice}</span>
              </p>
              <p className="flex justify-between text-lg font-medium mt-3">
                <span>Total Amount:</span>
                <span>₹ {finalPrice}</span>
              </p>
            </div>

            <button onClick={OrderButton} className="w-full py-3 mt-6 cursor-pointer bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition">
              Place Order
            </button>
          </div>
        </div>
      {/* </form> */}
      <Footer />
    </>
  );
}



