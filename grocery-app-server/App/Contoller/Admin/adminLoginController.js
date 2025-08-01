
const admin = require("../../Model/adminLoginModal");
const jwt = require("jsonwebtoken");
const tokenKey = 'grocery-app@123';

exports.loginAdmin = async (req, res) => {
  const { email, password } = req.body;

  try {
    let existingAdmin = await admin.findOne({ email: "admin@example.com" });

    if (!existingAdmin) {
      const defaultAdmin = new admin({ email: "admin@example.com", password: "admin123" });
      await defaultAdmin.save();
      existingAdmin = defaultAdmin;
      console.log("✅ Default admin created.");
    }

    if (email !== existingAdmin.email || password !== existingAdmin.password) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ adminId: existingAdmin._id }, tokenKey, { expiresIn: "10d" });

    return res.status(200).json({
      message: "Login successful",
      token,
      admin: {
        id: existingAdmin._id,
        email: existingAdmin.email,
      },
    });
  } catch (error) {
    console.error("❌ Login Error:", error);
    res.status(500).json({ message: "Login failed", error: error.message });
  }
};

exports.verifyAdmin = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "No token provided" });

    const decoded = jwt.verify(token, tokenKey);
    const adminData = await admin.findById(decoded.adminId);

    if (!adminData) return res.status(404).json({ message: "Admin not found" });

    res.status(200).json({ admin: { id: adminData._id, email: adminData.email } });
  } catch (error) {
    res.status(401).json({ message: "Token verification failed", error: error.message });
  }
};
