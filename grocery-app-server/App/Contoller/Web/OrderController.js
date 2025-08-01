const mongoose = require("mongoose");
const orderCollection = require("../../Model/web/Order");
const cartCollection = require("../../Model/add-to-cart");

//website
// exports.placeOrder = async (req, res) => {
//   try {
//     const { userId, items, amount, address, paymentType } = req.body;

//     console.log("📦 Incoming Order Body:", req.body);

//     // ✅ Validate required fields
//     if (!userId || !items || !Array.isArray(items) || items.length === 0 || !amount || !address || !paymentType) {
//       return res.status(400).json({
//         success: false,
//         message: "❌ Missing required fields",
//       });
//     }

//     // ✅ Validate price in each item
//     const formattedItems = [];
//     for (let i = 0; i < items.length; i++) {
//       const item = items[i];

//       if (!item.productId || !item.productName || !item.quantity || item.price === undefined) {
//         return res.status(400).json({
//           success: false,
//           message: `❌ Item ${i + 1} is missing required fields (productId/productName/quantity/price).`,
//         });
//       }

//       formattedItems.push({
//         productId: new mongoose.Types.ObjectId(item.productId),
//         productName: item.productName,
//         quantity: item.quantity,
//         price: item.price,
//       });
//     }

//     // console.log("🧾 Formatted Items:", formattedItems);

//     const newOrder = await orderCollection.create({
//       userId: new mongoose.Types.ObjectId(userId),
//       items: formattedItems,
//       amount,
//       address,
//       paymentType,
//     });

//  await cartCollection.deleteMany({ userId });

//     return res.status(201).json({
//       success: true,
//       message: "✅ Order placed successfully",
//       data: newOrder,
//     });

//   } catch (error) {
//     console.error("❌ Server Error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "🚨 Internal server error",
//       error: error.message,
//     });
//   }
// };

exports.placeOrder = async (req, res) => {
  try {
    const { userId, items, amount, address, paymentType } = req.body;

    // console.log("📦 Incoming Order Body:", req.body);

    // ✅ Validate required fields
    if (
      !userId ||
      !items ||
      !Array.isArray(items) ||
      items.length === 0 ||
      !amount ||
      !address ||
      !paymentType
    ) {
      return res.status(400).json({
        success: false,
        message: "❌ Missing required fields",
      });
    }

    // ✅ Validate price in each item
    // ✅ Validate price in each item
    const formattedItems = [];
    for (let i = 0; i < items.length; i++) {
      const item = items[i];

      if (
        !item.productId ||
        !item.productName ||
        item.offerPrice === undefined ||
        !item.productImage ||
        item.quantity === undefined ||
        item.price === undefined
      ) {
        return res.status(400).json({
          success: false,
          message: `❌ Item ${
            i + 1
          } is missing required fields (productId/productName/offerPrice/productImage/quantity/price).`,
        });
      }

      formattedItems.push({
        productId: new mongoose.Types.ObjectId(item.productId),
        productName: item.productName,
        quantity: item.quantity,
        offerPrice: item.offerPrice,
        productImage: item.productImage,
        price: item.price,
      });
    }

    // console.log("🧾 Formatted Items:", formattedItems);

    const newOrder = await orderCollection.create({
      userId: new mongoose.Types.ObjectId(userId),
      items: formattedItems,
      amount,
      address,
      paymentType,
    });

    await cartCollection.deleteMany({ userId });

    return res.status(201).json({
      success: true,
      message: "✅ Order placed successfully",
      data: newOrder,
    });
  } catch (error) {
    console.error("❌ Server Error:", error);
    return res.status(500).json({
      success: false,
      message: "🚨 Internal server error",
      error: error.message,
    });
  }
};


//website my order
exports.getPlaceOrder = async (req, res) => {
  try {
    const userId = req.query.userId;  // query param se lena

    if (!userId) {
      return res.status(400).json({ success: false, message: "UserId missing" });
    }

    const orders = await orderCollection.find({ userId }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Orders fetched successfully",
      data: orders,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};


//website


//website my order
// exports.getPlaceOrder = async (req, res) => {
//   try {
//     const userId = req.query.userId; // query param se lena

//     if (!userId) {
//       return res
//         .status(400)
//         .json({ success: false, message: "UserId missing" });
//     }

//     const orders = await orderCollection
//       .find({ userId })
//       .sort({ createdAt: -1 });

//     return res.status(200).json({
//       success: true,
//       message: "Orders fetched successfully",
//       data: orders,
//     });
//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: "Internal server error",
//       error: error.message,
//     });
//   }
// };


exports.getAllOrder = async (req, res) => {
  try {
    const orders = await orderCollection.find().sort({ createdAt: -1 }); // latest first
    res.status(200).json({ orders });
  } catch (error) {
    console.error("Error fetching orders:", error.message);
    res.status(500).json({ message: "Failed to fetch orders", error: error.message });
  }
};
