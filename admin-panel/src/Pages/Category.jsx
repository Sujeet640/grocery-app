import axios from "axios";
import React, { useEffect, useState } from "react";
import { baseUrl } from "../baseUrl/BaseUrl";
import { useNavigate, useParams } from "react-router-dom";

export default function Category() {
  let { id } = useParams();
  let navigate = useNavigate();

  let [productCategory, setProductCategory] = useState({
    categoryName: "",
    categoryDesc: "",
    categoryImage: "", // Will be file object for upload
  });

  let inputCat = (event) => {
    if (event.target.name === "categoryImage") {
      setProductCategory({
        ...productCategory,
        categoryImage: event.target.files[0],
      });
    } else {
      setProductCategory({
        ...productCategory,
        [event.target.name]: event.target.value,
      });
    }
  };

  let productSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData();
    formData.append("categoryName", productCategory.categoryName);
    formData.append("categoryDesc", productCategory.categoryDesc);
    if (productCategory.categoryImage) {
      formData.append("categoryImage", productCategory.categoryImage);
    }

    const apiUrl = id
      ? `${baseUrl}/api/categorey/update-category/${id}`
      : `${baseUrl}/api/categorey/add-categorey`;

    const request = id ? axios.put : axios.post;

    request(apiUrl, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
      .then((res) => {
        if (res.data.status) {
          alert(res.data.message);
          navigate("/admin-dashboard/view-category");
        } else {
          alert(res.data.message || "Operation failed");
        }
      })
      .catch((err) => {
        console.error(err);
        alert("Server error.");
      });
  };

  useEffect(() => {
    if (id) {
      axios
        .get(`${baseUrl}/api/categorey/get-categorey`)
        .then((res) => {
          const existing = res.data.find((cat) => cat._id === id);
          if (existing) {
            setProductCategory({
              categoryName: existing.categoryName,
              categoryDesc: existing.categoryDesc,
              categoryImage: "", // Don't prefill file input
            });
          }
        })
        .catch((err) => {
          console.error("Error loading category", err);
        });
    }
  }, [id]);

  return (
    <>
      <section className="px-10 py-5">
        <h1 className="mb-4 text-[30px] font-medium ">
          {id ? "Update Category" : "Add Category"}
        </h1>
        <div className="w-[500px] border-[1px] p-5 rounded-[5px] ">
          <form onSubmit={productSubmit}>
            <div className="mb-[25px]">
              <label className="text-[18px] font-semibold">Category Name</label>
              <input
                type="text"
                onChange={inputCat}
                value={productCategory.categoryName}
                name="categoryName"
                placeholder="Write category..."
                className="w-full h-[50px] border-[1px] rounded-[5px] pl-5 text-[20px] mt-2"
              />
            </div>
            <div className="mb-[25px]">
              <label className="text-[18px] font-semibold">
                Category Image
              </label>
              <input
                type="file"
                onChange={inputCat}
                name="categoryImage"
                className="w-full h-[50px] border-[1px] rounded-[5px] pl-5 text-[20px] mt-2"
              />
            </div>
            <div className="mb-[25px]">
              <label className="text-[18px] font-semibold">Description</label>
              <textarea
                name="categoryDesc"
                onChange={inputCat}
                value={productCategory.categoryDesc}
                placeholder="Write description..."
                className="w-full h-[150px] mt-2 pt-2 border-[1px] rounded-[5px] pl-5 text-[20px] "
              ></textarea>
            </div>
            <div>
              <button className="bg-green-500 mx-auto block py-3 px-7 text-[18px] rounded-[6px] text-white hover:text-gray-100 hover:bg-green-600 ">
                {id ? "Update Category" : "Add Category"}
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
