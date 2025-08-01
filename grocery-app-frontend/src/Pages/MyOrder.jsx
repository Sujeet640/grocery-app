import React, { useContext, useEffect, useState } from "react";
import Header from "../Common/Header";
import Footer from "../Common/Footer";
import axios from "axios";
import { Url } from "../BaseUrl/Url";
import { loginContext } from "../ContextApi/Contexts";
import { useNavigate } from "react-router-dom";

export default function MyOrder() {
  let [viewOrder, setViewOrder] = useState([]);
  let { token } = useContext(loginContext);

 
  useEffect(() => {
  if (!token) return; // ✅ check before doing anything

  try {
    const decodedToken = JSON.parse(atob(token.split(".")[1]));
    const userId = decodedToken._id || decodedToken.id || decodedToken.userId;

    


    axios
      .get(`${Url}api/order/view-order?userId=${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        const orders = res.data?.data; // ✅ Extract only the array
        if (Array.isArray(orders)) {
          setViewOrder(orders);
        } else {
          setViewOrder([]);
        }
      })
      .catch((err) => {
        console.error("❌ Failed to fetch orders:", err);
        setViewOrder([]);
      });

  } catch (error) {
    console.error("❌ Token decode failed:", error);
  }
}, [token]);



  return (
    <>
      <Header />
      <section className="w-full py-[50px] p-[25px]">
        <div className="max-w-[1000px] mx-auto ">
          <h1 className="mb-5 font-bold text-[20px]  ">My Order</h1>

          {viewOrder.map((order) => (
            <div
              key={order._id}
              className="border border-gray-300 text-gray-500 rounded-lg mb-10 p-4 py-5 "
            >
              {/* Order Summary */}
              <div className="flex justify-between items-center ">
                <h1 className="text-lg font-semibold text-gray-700 mb-2">
                  Order ID: {order._id}
                </h1>
                <p className="text-lg font-semibold text-gray-700 mb-2">
                  Payment Type: {order.paymentType}
                </p>
                <p className="text-lg font-semibold text-gray-700 mb-2">
                  Total Amount: ₹ {order.amount}
                </p>
              </div>

              <div className="flex justify-between items-center  border-t pt-4 mt-4">
                <div className="flex justify-between items-center  gap-4">
                  {order.items.map((v, i) => {
                    return (
                      <div key={i}>
                        <div className="bg-green-200 p-3 mb-2 rounded-[6px] table">
                          <img
                            src={v.productImage}
                            alt={v.productName}
                            className="w-16 h-16 object-cover rounded"
                          />
                        </div>
                        <div>
                          <h2 className="font-medium text-gray-800">
                            {v.productName}
                          </h2>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className=" text-right">
                  <p className="text-gray-500 text-[17px] font-semibold mb-2">
                    status: {order.status}
                  </p>
                  <p className="text-gray-500 text-[17px] font-semibold mb-2">
                    Date: {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                  {order?.items?.map((item, index) => (
                    <p
                      className="text-gray-500 text-[17px] font-semibold "
                      key={index}
                    >
                      Quantity: {item.quantity}
                    </p>
                  ))}
                </div>

                <div className="">
                  <p className="text-gray-500 text-[18px] font-semibold mb-4">
                    Amount: {order.amount}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}
