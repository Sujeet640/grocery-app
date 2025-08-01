import { faUpload } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { baseUrl } from "../baseUrl/BaseUrl";
import { useParams } from "react-router-dom";

const ProductImageUpload = () => {
  const [imagesPreview, setImagesPreview] = useState([null, null, null, null]);
  const [imageFiles, setImageFiles] = useState([null, null, null, null]);
  const [productCategories, setProductCategories] = useState([]);
  const { id } = useParams();

  const [productData, setProductData] = useState({
    productName: "",
    productDescription: "",
    productCategory: "",
    productPrice: "",
    offerPrice: "",
    availability: true, // ✅ boolean
  });

  useEffect(() => {
    axios
      .get(`${baseUrl}/api/categorey/get-categorey`)
      .then((res) => setProductCategories(res.data))
      .catch((err) => console.error("Error fetching categories:", err));
  }, []);

  const handleImageChange = (e, index) => {
    const file = e.target.files[0];
    if (!file) return;

    const updatedPreviews = [...imagesPreview];
    const updatedFiles = [...imageFiles];

    updatedPreviews[index] = URL.createObjectURL(file);
    updatedFiles[index] = file;

    setImagesPreview(updatedPreviews);
    setImageFiles(updatedFiles);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProductData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setImagesPreview([null, null, null, null]);
    setImageFiles([null, null, null, null]);
    setProductData({
      productName: "",
      productDescription: "",
      productCategory: "",
      productPrice: "",
      offerPrice: "",
      availability: true,
    });
  };

  const addProduct = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    imageFiles.forEach((file) => {
      if (file) formData.append("productImage", file);
    });

    formData.append("productName", productData.productName);
    formData.append("productDescription", productData.productDescription);
    formData.append("productCategory", productData.productCategory);
    formData.append("productPrice", productData.productPrice);
    formData.append("offerPrice", productData.offerPrice);
    formData.append("isAvailable", productData.availability); // ✅ Correct key + boolean value

    // try {
    //   const res = await axios.post(
    //     `${baseUrl}/api/product/add-product`,
    //     formData,
    //     {
    //       headers: { "Content-Type": "multipart/form-data" },
    //     }
    //   );
    //   alert(res.data.message || "Product added successfully");
    //   resetForm();
    // } catch (error) {
    //   console.error("Error adding product:", error);
    //   alert(
    //     error.response?.data?.message || "Failed to add product. Try again."
    //   );
    // }

    const apiUrl = id
      ? `${baseUrl}/api/product/update-product-detail/${id}` // ✅ use PUT for update
      : `${baseUrl}/api/product/add-product`; // ✅ use POST for add
    const request = id ? axios.put : axios.post;
    try {
      const res = await request(apiUrl, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert(res.data.message || "Product added/updated successfully");
      resetForm();
    } catch (error) {
      console.error("Error adding/updating product:", error);
      alert(
        error.response?.data?.message || "Failed to add/update product. Try again."
      );
    }
  };

 useEffect(() => {
  if (id) {
    axios
      .get(`${baseUrl}/api/product/get-all-products`) // ✅ use GET, not PUT
      .then((res) => {
        const final = res.data;
        const existingProduct = final.find((prod) => prod._id === id);
        if (existingProduct) {
          setProductData({
            productName: existingProduct.productName,
            productDescription: existingProduct.productDescription,
            productCategory: existingProduct.productCategory._id,
            productPrice: existingProduct.productPrice,
            offerPrice: existingProduct.offerPrice || "",
            availability: existingProduct.isAvailable, // ✅ use isAvailable
            productImage: existingProduct.productImage || "",
          });

          const updatedPreviews = imagesPreview.map((_, index) =>
            existingProduct.productImage[index]
              ? existingProduct.productImage[index]
              : null
          );
          setImagesPreview(updatedPreviews);
        } else {
          console.error("Product not found");
          resetForm();
        }
      })
      .catch((err) => {
        console.error("Failed to fetch product", err);
        // alert("Error loading product");
      });
  } else {
    resetForm();
  }
}, [id]);


  return (
    <div className="px-10 py-2 w-[550px]">
      <form onSubmit={addProduct}>
        {/* Image Upload Section */}
        <div className="mb-4">
          <label className="block text-lg font-semibold mb-2">
            Product Image
          </label>
          <div className="flex gap-4 flex-wrap">
            {imagesPreview.map((img, index) => (
              <div
                key={index}
                className="relative w-24 h-24 border-2 border-dashed rounded overflow-hidden"
              >
                <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer">
                  {img ? (
                    <img
                      src={img}
                      alt={`Upload ${index}`}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <>
                      <FontAwesomeIcon
                        icon={faUpload}
                        className="text-xs text-gray-500"
                      />
                      <span className="text-xs text-gray-500">Upload</span>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleImageChange(e, index)}
                  />
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Product Inputs */}
        <div className="mb-4">
          <label className="block text-lg font-semibold mb-2">
            Product Name
          </label>
          <input
            name="productName"
            value={productData.productName}
            onChange={handleInputChange}
            type="text"
            placeholder="Type here"
            className="w-full py-3 text-[18px] pl-4 outline-none border-2"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-lg font-semibold mb-2">
            Product Description
          </label>
          <textarea
            name="productDescription"
            value={productData.productDescription}
            onChange={handleInputChange}
            className="w-full h-[100px] resize-none py-3 text-[18px] pl-4 outline-none border-2"
            placeholder="Type here"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-lg font-semibold mb-2">Category</label>
          <select
            className="w-full py-3 px-2 outline-none border-2"
            name="productCategory"
            value={productData.productCategory}
            onChange={handleInputChange}
            required
          >
            <option value="">Select Category</option>
            {productCategories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.categoryName}
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-between mb-4">
          <div>
            <label className="block text-lg font-semibold mb-2">
              Product Price
            </label>
            <input
              name="productPrice"
              value={productData.productPrice}
              onChange={handleInputChange}
              type="number"
              min={1}
              className="border-2 py-3 pl-2 outline-none"
              placeholder="0"
              required
            />
          </div>
          <div>
            <label className="block text-lg font-semibold mb-2">
              Offer Price
            </label>
            <input
              name="offerPrice"
              value={productData.offerPrice}
              onChange={handleInputChange}
              type="number"
              min={1}
              className="border-2 py-3 pl-2 outline-none"
              placeholder="0"
            />
          </div>
        </div>

        {/* Availability Radio */}
        <div className="mb-4 flex justify-between items-center">
          <label className="flex items-center">
            <input
              type="radio"
              name="availability"
              checked={productData.availability === true}
              onChange={() =>
                setProductData((prev) => ({ ...prev, availability: true }))
              }
              className="mr-2 w-4 h-4"
            />
            <span className="text-[16px] font-semibold">Is Available</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="availability"
              checked={productData.availability === false}
              onChange={() =>
                setProductData((prev) => ({ ...prev, availability: false }))
              }
              className="mr-2 w-4 h-4"
            />
            <span className="text-[16px] font-semibold">Is Not Available</span>
          </label>
        </div>

        <button
          type="submit"
          className="bg-red-800 text-white px-6 py-2 text-[18px] rounded-[6px]"
        >
          ADD
        </button>
      </form>
    </div>
  );
};

export default ProductImageUpload;
