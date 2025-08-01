let express = require("express");
let app = express();

let cors = require("cors");
const { default: mongoose } = require("mongoose");
const Route = require("./App/Router");

const allowedOrigin = ["http://localhost:5173","http://localhost:5174"]

app.use(
  cors({
    origin: allowedOrigin,
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
  })
);
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/grocery-databases", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

app.use("/api", Route);

app.use("/uploads/", express.static("uploads"));
app.use("/productUploads/", express.static("productUploads"));

let PORT = 5000;
// Starting the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
