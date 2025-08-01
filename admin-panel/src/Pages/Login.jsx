import { useNavigate } from "react-router-dom";
import axios from "axios";
import React, { useState, useContext, useEffect } from 'react';
import { AdminContext } from '../context/ContexApi';

export default function Login() {
  const navigate = useNavigate();
  const { login,loading,adminLogin } = useContext(AdminContext);

  const [loginAdmin, setLoginAdmin] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const inputValue = (e) => {
    setLoginAdmin({ ...loginAdmin, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("http://127.0.0.1:5000/api/admin/login", loginAdmin);
      const { token, admin, message } = res.data;

      if (token) {
        localStorage.setItem("token", token);
        login(admin);
        alert(message || "Login successful!");
        navigate("/admin-dashboard");
      } else {
        setError("Login failed: No token received.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  useEffect(() => {
  if (!loading && adminLogin) {
    navigate("/admin-dashboard"); // already logged in, redirect to dashboard
  }
}, [adminLogin, loading, navigate]);


  return (
    <div className="p-[30px]">
      <form onSubmit={handleSubmit} className="w-[400px] mx-auto p-4 shadow-xl border border-gray-200 bg-white">
        <p className="text-2xl font-medium text-center text-indigo-500">Admin Login</p>
        {error && <p className="text-red-500 text-center mt-2">{error}</p>}

        <div className="mt-4">
          <p>Email</p>
          <input
            type="email"
            name="email"
            placeholder="admin@example.com"
            value={loginAdmin.email}
            onChange={inputValue}
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500"
            required
          />
        </div>

        <div className="mt-4">
          <p>Password</p>
          <input
            type="password"
            name="password"
            placeholder="admin123"
            value={loginAdmin.password}
            onChange={inputValue}
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-indigo-500 mt-4 hover:bg-indigo-600 text-white w-full py-2 rounded-md"
        >
          Login
        </button>
      </form>
    </div>
  );
}
