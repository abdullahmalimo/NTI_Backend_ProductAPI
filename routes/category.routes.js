const express = require("express");
const router = express.Router();
const {
    createCategory,
    getAllCategories
} = require("../controllers/category.controller");

router.get("/", getAllCategories);
router.post("/", createCategory);

module.exports = router;
