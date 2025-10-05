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
const categoryRoute = require("./routes/categoryRoute");
const subCategoryRoute = require("./routes/subCategoryRoute");
const sizeRoute = require("./routes/sizeRoute");
const brandRoute = require("./routes/brandRoute");
const cartRoute = require("./routes/cartRoute");
const addressRoute = require("./routes/addressRoute");
const orderRoute = require("./routes/orderRoute");
const companyRoute = require("./routes/companyRoute");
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
app.use("/api/category", categoryRoute)
app.use("/api/subcategory", subCategoryRoute)
app.use("/api/size", sizeRoute)
app.use("/api/brand", brandRoute)
app.use("/api/cart", cartRoute)
app.use("/api/address", addressRoute)
app.use("/api/order", orderRoute)
app.use("/api/company", companyRoute)
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
