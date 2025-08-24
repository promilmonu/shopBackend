const about = require("../controllers/aboutController");
const upload = require("../utils/upload");
const { authenticateToken } = require("../middlewares/authmiddleware");
const aboutRoute = require("express").Router();

aboutRoute.post("/add-about", authenticateToken, about.createAbout);

aboutRoute.post(
  "/add-about-image",
  upload.single("aboutIconImage"),
  authenticateToken,
  about.createAboutImage
);

aboutRoute.get("/", about.getAbout);
aboutRoute.put("/:id", authenticateToken, about.updateAbout);

aboutRoute.get("/:id", about.getByIdAbout);
aboutRoute.delete("/:id", authenticateToken, about.deleteAbout);
module.exports = aboutRoute;
