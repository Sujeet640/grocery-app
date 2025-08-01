const addressCollection = require("../../Model/address");

exports.addAddress = async (req, res) => {
  // try {
  //   const { userId, address } = req.body;
  //   await addressCollection.create({ ...address, userId });
  //   res.status(201).json({ message: "Address added successfully" });
  // } catch (error) {
  //   console.error("Error adding address:", error);
  //   res.status(500).json({ message: "Internal server error" });
  // }
  try {
    const { userId, ...address } = req.body; // ✅ Accept flat fields
    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    await addressCollection.create({ ...address, userId });

    res.status(201).json({ message: "Address added successfully" });
  } catch (error) {
    console.error("Error adding address:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.getAddress = async (req, res) => {
  try {
    const { id } = req.params;
    const addresses = await addressCollection.find({ userId: id });
    res.status(200).json({ success: true, addresses });
  } catch (error) {
    console.error("Error fetching address:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

