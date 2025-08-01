import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle, faDashboard, faExchange, faList, faPlusCircle, faUser } from '@fortawesome/free-solid-svg-icons';
import { faJediOrder } from '@fortawesome/free-brands-svg-icons';


export default function Sidebar() {
  return (
    <>
      <div className="w-[300px] text-white h-screen bg-gray-800 fixed left-0 bottom-0 space-y-5">
        <div className="flex items-center justify-center bg-teal-700">
          <h3 className="text-white py-[20px] text-[22px] font-bold">Admin Panel</h3>
        </div>
        <div className="px-4">
          <div className="flex items-center mb-5 py-2.5 rounded space-x-4 bg-[blue] px-4">
            <Link to="/admin-dashboard" className="flex items-center space-x-3">
              <FontAwesomeIcon icon={faDashboard} />
              <span>Dashboard</span>
            </Link>
          </div>
          <div className="flex items-center mb-5 py-2.5 rounded space-x-4 bg-[blue] px-4">
            <Link to="/admin-dashboard/category" className="flex items-center space-x-3">
              <FontAwesomeIcon icon={faList} />
              <span>Add Category</span>
            </Link>
          </div>
          <div className="flex items-center mb-5 py-2.5 rounded space-x-4 bg-[blue] px-4">
            <Link to="/admin-dashboard/view-category" className="flex items-center space-x-3">
              <FontAwesomeIcon icon={faCheckCircle} />
              <span>Category List</span>
            </Link>
          </div>
          <div className="flex items-center mb-5 py-2.5 rounded space-x-4 bg-[blue] px-4">
            <Link to="/admin-dashboard/add-product" className="flex items-center space-x-3">
              <FontAwesomeIcon icon={faPlusCircle} />
              <span>Add Product</span>
            </Link>
          </div>
          <div className="flex items-center mb-5 py-2.5 rounded space-x-4 bg-[blue] px-4">
            <Link to="/admin-dashboard/view-product" className="flex items-center space-x-3">
              <FontAwesomeIcon icon={faCheckCircle
              } />
              <span>Product List</span>
            </Link>
          </div>
          <div className="flex items-center mb-5 py-2.5 rounded space-x-4 bg-[blue] px-4">
            <Link to="/admin-dashboard/order-page" className="flex items-center space-x-3">
              <FontAwesomeIcon icon={faJediOrder} />
              <span>Order Details</span>
            </Link>
          </div>
          <div className="flex items-center mb-5 py-2.5 rounded space-x-4 bg-[blue] px-4">
            <Link to="/admin-dashboard/change-password" className="flex items-center space-x-3">
              <FontAwesomeIcon icon={faExchange} />
              <span>Change Password</span>
            </Link>
          </div>
          <div className="flex items-center mb-5 py-2.5 rounded space-x-4 bg-[blue] px-4">
            <Link to="/admin-dashboard/user-detail" className="flex items-center space-x-3">
              <FontAwesomeIcon icon={faUser} />
              <span>User</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
