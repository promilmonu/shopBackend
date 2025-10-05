const company = require("../controllers/companyController");
const companyRoute = require("express").Router();
const upload = require("../utils/upload");
const { authenticateToken } = require("../middlewares/authmiddleware");

companyRoute.post(
  "/add-company-logo",
  upload.single("add-company-logo"),
  authenticateToken,
  company.addCompanyLogoController
);
companyRoute.post("/add-company", authenticateToken, company.addCompany);
companyRoute.get("/", company.getCompany);
companyRoute.put("/:id", authenticateToken, company.companyUpdate);
companyRoute.get("/:id", company.getByIdCompany);
companyRoute.delete("/:id", authenticateToken, company.deleteCompany);

module.exports = companyRoute;
