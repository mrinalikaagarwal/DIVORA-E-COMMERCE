const express = require("express");

const router = express.Router();

const {
    createCategory,
    getCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
} = require("../controllers/categoryController");


// CREATE
router.post("/", createCategory);


// READ ALL
router.get("/", getCategories);


// READ SINGLE
router.get("/:id", getCategoryById);


// UPDATE
router.put("/:id", updateCategory);


// DELETE
router.delete("/:id", deleteCategory);


module.exports = router;