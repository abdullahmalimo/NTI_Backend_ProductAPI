const Product = require("../models/product.model");
const Category = require("../models/category.model");

// GET /api/products
// Examples: ?status=available&sort=price&limit=5
exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find().populate("category");
        return res.status(200).json(products);
    } catch (error) {
        return res.status(500).json({ message: "Server error" });
    }
};

exports.getOneProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate("category");
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        return res.status(200).json(product);
    } catch (error) {
        return res.status(500).json({ message: "Server error" });
    }
};

exports.createProduct = async (req, res) => {
    try {
        const { name, description, price, stock, status, category } = req.body;
        const categoryExists = await Category.findById(category);

        if (!categoryExists) {
            return res.status(400).json({ message: "Category does not exist" });
        }

        const product = await Product.create({
            name, description, price, stock, status, category
        });
        return res.status(201).json(product);
    } catch (error) {
        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({ message: error.message });
        }
        return res.status(500).json({ message: "Server error" });
    }
};

exports.updateProduct = async (req, res) => {
    try {
        if (req.body.category) {
            const categoryExists = await Category.findById(req.body.category);
            if (!categoryExists) {
                return res.status(400).json({ message: "Category does not exist" });
            }
        }

        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        ).populate("category");

        if (!updatedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }
        return res.status(200).json(updatedProduct);
    } catch (error) {
        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({ message: error.message });
        }
        return res.status(500).json({ message: "Server error" });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);
        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }
        return res.status(200).json({
            message: "Product deleted successfully",
            product: deletedProduct
        });
    } catch (error) {
        return res.status(500).json({ message: "Server error" });
    }
};
