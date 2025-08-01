var jwt = require("jsonwebtoken");
const signUpModels = require("../../Model/web/signUp");
const cartCollection = require("../../Model/add-to-cart");
var tokenKey = "grocery@1234!";

exports.signUp = async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    // 1. Validate required fields
    if (!name || !email || !password || !confirmPassword) {
      return res
        .status(400)
        .json({ status: 0, message: "All fields are required." });
    }

    // 2. Check if passwords match
    if (password !== confirmPassword) {
      return res
        .status(400)
        .json({ status: 0, message: "Passwords do not match." });
    }

    // 3. Check if email already exists
    const existingUser = await signUpModels.findOne({ email });
    if (existingUser) {
      return res
        .status(409)
        .json({ status: 0, message: "Email already exists." });
    }

    // 4. Save user directly (no hashing)
    const user = new signUpModels({
      name,
      email,
      password,
      confirmPassword,
    });

    const savedUser = await user.save();

    res.status(201).json({
      status: 1,
      message: "Signup successful.",
      user: {
        id: savedUser._id,
        name: savedUser.name,
        email: savedUser.email,
      },
    });
  } catch (error) {
    console.error("Signup Error:", error);
    res
      .status(500)
      .json({ status: 0, message: "Server error. Please try again." });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Check if email & password are provided
    if (!email || !password) {
      return res
        .status(400)
        .json({ status: 0, message: "Email and password are required." });
    }

    // 2. Find user by email
    const loginUser = await signUpModels.findOne({ email });

    if (!loginUser) {
      return res
        .status(404)
        .json({ status: 0, message: "Email is not registered." });
    }

    // 3. Compare plain password
    if (password !== loginUser.password) {
      return res
        .status(401)
        .json({ status: 0, message: "Password is incorrect." });
    }

    // 4. Create JWT token
    const token = jwt.sign({ userId: loginUser._id }, tokenKey, {
      expiresIn: "7d",
    });

    // 5. Success response
    return res.status(200).json({
      status: 1,
      id: loginUser._id,
      email: loginUser.email,
      message: "Login successful",
      token,
    });
  } catch (err) {
    console.error("Login Error:", err);
    return res
      .status(500)
      .json({ status: 0, message: "Server error. Please try again." });
  }
};

exports.verifyUser = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    const decoded = jwt.verify(token, tokenKey);

    const userData = await signUpModels.findById(decoded.userId);

    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    // ✅ Token is valid and user found
    return res
      .status(200)
      .json({
        message: "User verified",
        id: userData._id,
        email: userData.email,
      });
  } catch (error) {
    console.error("Token verification failed:", error);
    return res
      .status(401)
      .json({ message: "Token verification failed", error: error.message });
  }
};

exports.addToCart = async (req, res) => {
  try {
    const { userId, cartItems } = req.body;

    if (!userId || !Array.isArray(cartItems)) {
      return res.status(400).json({ message: "Invalid request body" });
    }

    // Find user's cart or create one
    let userCart = await cartCollection.findOne({ userId });

    if (!userCart) {
      // Create new cart with items
      userCart = new cartCollection({
        userId,
        cartItems,
      });
    } else {
      // Update existing cart
      cartItems.forEach((newItem) => {
        const existingItemIndex = userCart.cartItems.findIndex(
          (item) => item.productId.toString() === newItem.productId
        );

        if (existingItemIndex !== -1) {
          // Product exists, increase quantity
          userCart.cartItems[existingItemIndex].quantity += newItem.quantity;
        } else {
          // Product doesn't exist, add to cart
          userCart.cartItems.push(newItem);
        }
      });
    }

    await userCart.save();

    res.status(200).json({
      message: "✅ Cart updated successfully",
      cartItems: userCart.cartItems,
    });
  } catch (error) {
    console.error("❌ Error updating cart:", error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
};


exports.viewCart = async (req, res) => {
  try {
    const userId = req.params.id;

    const cart = await cartCollection.findOne({ userId });

    if (!cart) {
      // ✅ Instead of 404, return an empty cart structure
      return res.status(200).json({ cartItems: [] });
    }

    return res.status(200).json({ cartItems: cart.cartItems });

    res.status(200).json(cart);
  } catch (error) {
    console.error("❌ Error fetching cart:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};


// ✅ Delete a specific product from a user's cart
// Controller
exports.deleteCartItem = async (req, res) => {
  const { userId, productId } = req.query;
  if (!userId || !productId) {
    return res.status(400).json({ message: "Missing userId or productId" });
  }

  const updatedCart = await cartCollection.findOneAndUpdate(
    { userId },
    { $pull: { cartItems: { productId } } },
    { new: true }
  );

  res.status(200).json({ message: "Item deleted", cartItems: updatedCart.cartItems });
};

