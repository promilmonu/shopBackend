require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const cloudinary=require("./config/cloudinary");
const path = require("path");
const authRouter = require("./routes/authRoute");
const headerRoute = require("./routes/headerRoute");
const cors = require("cors");
const aboutRoute = require("./routes/aboutRoute");
const contactRoute = require("./routes/contactRoute");
const productsRoute = require("./routes/productsRoute");
app = express();
app.use(cors());
app.use("/uploads", express.static(path.join(__dirname, "/uploads")));
const PORT = process.env.PORT || 4000;
connectDB();
cloudinary();

app.use(express.json());
app.use("/api/", authRouter);
app.use("/api/header", headerRoute);
app.use("/api/about", aboutRoute);
app.use("/api/contact", contactRoute);
app.use("/api/product", productsRoute)
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
