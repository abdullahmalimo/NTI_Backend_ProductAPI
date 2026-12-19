const Category = require("../models/category.model");

exports.createCategory = async (req, res) => {
    try {
        const category = await Category.create({
            name: req.body.name,
            description: req.body.description
        });
        return res.status(201).json(category);
    } catch (error) {
        if (error.name === "ValidationError" || error.code === 11000) {
            return res.status(400).json({ message: error.message });
        }
        return res.status(500).json({ message: "Server error" });
    }
};

exports.getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find();
        return res.status(200).json(categories);
    } catch (error) {
        return res.status(500).json({ message: "Server error" });
    }
};
