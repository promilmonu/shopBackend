const subCategory = require("../controllers/subCategoryController");
const upload = require("../utils/upload");
const { authenticateToken } = require("../middlewares/authmiddleware");
const ValidationBluePrint = require("../middlewares/validationBluePrint.middleware");
const AuthorizationMiddleware = require("../middlewares/authorization.middleware");
const subCategoryRoute = require("express").Router();

subCategoryRoute.post(
  "/add-subcategory",
  authenticateToken,
  ValidationBluePrint.addSubCategorySchema(),

  AuthorizationMiddleware.schemaValidation,
  subCategory.addSubCategory
);

subCategoryRoute.post(
  "/add-subcategory-image",
  upload.single("subcategory-Image"),
  authenticateToken,
  subCategory.createSubCategoryImage
);
subCategoryRoute.get("/", subCategory.getSubCategory);
subCategoryRoute.put(
  "/:id",
  authenticateToken,
  ValidationBluePrint.addSubCategorySchema(),
  AuthorizationMiddleware.schemaValidation,
  subCategory.updateSubCategory
);
subCategoryRoute.get(
  "/:id",

  ValidationBluePrint.subCategoryIdSchema(),
  AuthorizationMiddleware.schemaValidation,
  subCategory.getByIdSubCategory
);
subCategoryRoute.get(
  "/categoryId/:id",

  ValidationBluePrint.subCategoryIdSchema(),
  AuthorizationMiddleware.schemaValidation,
  subCategory.getSubCategoriesByCategoryId
);
subCategoryRoute.delete(
  "/:id",
  authenticateToken,
  ValidationBluePrint.subCategoryIdSchema(),
  AuthorizationMiddleware.schemaValidation,
  subCategory.deleteSubCategory
);

module.exports = subCategoryRoute;
