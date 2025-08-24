const header = require("../controllers/headerController");
const upload = require("../utils/upload");
const { authenticateToken } = require("../middlewares/authmiddleware");
const headerRoute = require("express").Router();

headerRoute.post(
  "/add-header",
  authenticateToken,

  header.createHeaderController
);

headerRoute.post(
  "/add-header-image",
  authenticateToken,
  upload.single("header-image"),
  header.addHeaderImageController
);

headerRoute.put("/:id", authenticateToken, header.updateHeaderController);
headerRoute.delete("/:id", authenticateToken, header.deleteHeaderController);

headerRoute.get("/", header.getHeadersController);
headerRoute.get("/:id", authenticateToken, header.getByIdHeader);

module.exports = headerRoute;
