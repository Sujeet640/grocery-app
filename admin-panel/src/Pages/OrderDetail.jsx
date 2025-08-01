import axios from "axios";
import React, { useEffect, useState } from "react";
import { baseUrl } from "../baseUrl/BaseUrl";

export default function OrderDetail() {
  let [orderDetails, setOrderDetail] = useState([]);

  let fetchOrder = () => {
    const token = localStorage.getItem("token");
    axios
      .get(`${baseUrl}/api/order/get-all-order`)
      .then((res) => res.data)
      .then((final) => {
        console.log(final.orders);
        setOrderDetail(final.orders);
      });
  };

  useEffect(() => {
    fetchOrder();
  }, []);

  return (
    <div className="md:p-10 p-4 space-y-4">
      <h2 className="text-lg font-medium">Orders List</h2>
     {orderDetails.map((order, index) => (
  <div
    key={index}
    className="flex flex-col md:grid md:grid-cols-[2fr_1fr_1fr_1fr] md:items-center gap-5 p-5 max-w-4xl rounded-md border border-gray-300 text-gray-800"
  >
    {/* Product Images and Names */}
    <div className="flex gap-5">
      {/* Images Grid */}
      <div className="grid grid-cols-2 gap-2">
        {order.items.map((item, idx) => (
          <img
            key={idx}
            className="w-12 h-12 object-cover opacity-60 rounded"
            src={item.productImage}
            alt={item.productName}
          />
        ))}
      </div>

      {/* Product Names and Quantities */}
      <div>
        {order.items.map((item, itemIndex) => (
          <div key={itemIndex} className="flex flex-col justify-center">
            <p className="font-medium">
              {item.productName}
              <span
                className={`text-indigo-500 ${
                  item.quantity < 2 && "hidden"
                }`}
              >
                {" "}x {item.quantity}
              </span>
            </p>
          </div>
        ))}
      </div>
    </div>

    {/* Address Section */}
    <div className="text-sm">
      <p className="font-medium text-[20px] mb-2">
        {order.address.firstName} {order.address.lastName}
      </p>
      <p className="text-[17px] leading-6">
        {order.address.street}, {order.address.city}, {order.address.state},{" "}
        {order.address.zipcode}, {order.address.country}
      </p>
    </div>

    {/* Amount */}
    <p className="font-medium text-base my-auto text-black/70">
      ₹ {order.amount}
    </p>

    {/* Payment Info */}
    <div className="flex flex-col text-sm">
      <p>Method: {order.paymentType}</p>
      <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
      <p>Payment: {order.isPaid ? "Paid" : "Pending"}</p>
    </div>
  </div>
))}

    </div>
  );
}
