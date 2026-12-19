const express = require("express");
const router = express.Router();
const validateId = require("../middlewares/validateId");
const {
    getAllProducts,
    getOneProduct,
    createProduct,
    updateProduct,
    deleteProduct
} = require("../controllers/product.controller");

router.get("/", getAllProducts);
router.post("/", createProduct);
router.get("/:id", validateId, getOneProduct);
router.put("/:id", validateId, updateProduct);
router.delete("/:id", validateId, deleteProduct);

module.exports = router;
