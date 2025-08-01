import React, { useState } from "react";
import Header from "../Common/Header";
import Footer from "../Common/Footer";
import { NavLink } from "react-router-dom";
import axios from "axios";
import { Url } from "../BaseUrl/Url";

export default function Signup() {
  const [apiRes, setApiRes] = useState("");
  const [checkStatus, setCheckStatus] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (event) => {
    event.preventDefault();

    if (!checkStatus) {
      setError("Please accept the terms and conditions.");
      setTimeout(() => setError(""), 3000);
      return;
    }

    const name = event.target.name.value?.trim();
    const email = event.target.email.value?.trim();
    const password = event.target.password?.value.trim();
    const confirmPassword = event.target.confirmPassword?.value.trim();

    if (password !== confirmPassword) {
      setApiRes("Passwords do not match.");
      return;
    }

    const userObj = { name, email, password, confirmPassword };

    try {
      const res = await axios.post(`${Url}api/web/user/sign-up`, userObj);
      const data = res.data;

      setApiRes(data.status === 0 ? data.message : "Registration successful!");
    } catch (err) {
      console.error(err);
      setApiRes("Server error. Please try again.");
    }
  };

  return (
    <>
      <Header />
      <div className="w-full py-[50px] lg:py-[100px] px-[20px] lg:px-0">
        <div className="max-w-[1320px] mx-auto flex justify-center items-center">
          <div className="shadow rounded-[5px] p-[25px] w-[450px] bg-white">
            <h1 className="text-[25px] font-bold mb-4">Create an account</h1>
            <form onSubmit={handleRegister}>
              {apiRes && (
                <p className="text-red-600 font-medium mb-2">{apiRes}</p>
              )}

              <div className="mb-4">
                <label className="block font-bold text-[14px] mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  className="w-full border rounded-[10px] p-2 bg-gray-50 outline-none"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block font-bold text-[14px] mb-1">
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="name@company.com"
                  className="w-full border rounded-[10px] p-2 bg-gray-50 outline-none"
                  required
                />
              </div>

              <div className="mb-4">
                <label
                  htmlFor="password"
                  className="block font-semibold text-sm mb-1"
                >
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  id="password"
                  placeholder="Enter your password"
                  className="w-full border rounded-lg px-3 py-2 bg-gray-50 outline-none focus:ring-2 focus:ring-green-300"
                  required
                />
              </div>

              <div className="mb-4">
                <label
                  htmlFor="confirmPassword"
                  className="block font-semibold text-sm mb-1"
                >
                  Confirm Password
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  id="confirmPassword"
                  placeholder="Re-enter your password"
                  className="w-full border rounded-lg px-3 py-2 bg-gray-50 outline-none focus:ring-2 focus:ring-green-300"
                  required
                />
              </div>

              {error && <p className="text-red-700 text-sm mb-2">{error}</p>}

              <div className="flex items-center gap-2 mb-4">
                <input
                  type="checkbox"
                  checked={checkStatus}
                  onChange={() => setCheckStatus(!checkStatus)}
                  className="w-4 h-4"
                />
                <label>I accept the Terms and Conditions</label>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-[#98c298] hover:bg-[#7faa7f] text-[#346234] font-bold rounded-[10px] transition duration-200"
              >
                Create An Account
              </button>

              <p className="mt-4 text-sm text-gray-600 text-center">
                Already have an account?{" "}
                <NavLink to="/login" className="text-[#346234] font-bold">
                  Login here
                </NavLink>
              </p>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
