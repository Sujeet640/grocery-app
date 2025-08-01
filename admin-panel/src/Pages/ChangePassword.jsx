import React from "react";

export default function ChangePassword() {
  return (
    <div className="p-[30px] ">
      <form
        action=""
        className="w-[400px] mx-auto p-4  shadow-xl border border-gray-200 bg-white  "
      >
        <p className="text-2xl font-medium m-auto text-center ">
          <span className="text-indigo-500">Change Password</span>
        </p>
        <div className="w-full mt-4 ">
          <p>Old Password</p>
          <input
            placeholder="Old password"
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500"
            type="password"
            required
          />
        </div>
        <div className="w-full mt-4 ">
          <p>New Password</p>
          <input
            placeholder="New password"
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500"
            type="password"
            required
          />
        </div>
        <div className="w-full mt-4 ">
          <p>Confirm Password</p>
          <input
            placeholder="Confirm password"
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500"
            type="password"
            required
          />
        </div>
        <button className="bg-indigo-500 mt-4 hover:bg-indigo-600 transition-all text-white w-full py-2 rounded-md cursor-pointer">
          Change password
        </button>
      </form>
    </div>
  );
}
