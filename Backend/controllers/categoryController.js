const { Category } = require("../models");


// CREATE CATEGORY
const createCategory = async (req, res) => {

    try {

        const { name, description, status } = req.body;

        const category = await Category.create({
            name,
            description,
            status
        });

        res.status(201).json({
            message: "Category created successfully",
            category
        });


    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};



// GET ALL CATEGORY
const getCategories = async (req, res) => {

    try {

        const categories = await Category.findAll();

        res.status(200).json(categories);


    } catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};



// GET SINGLE CATEGORY
const getCategoryById = async(req,res)=>{

    try{

        const category = await Category.findByPk(req.params.id);


        if(!category){
            return res.status(404).json({
                message:"Category not found"
            });
        }


        res.json(category);


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};



// UPDATE CATEGORY
const updateCategory = async(req,res)=>{

    try{

        const category = await Category.findByPk(req.params.id);


        if(!category){
            return res.status(404).json({
                message:"Category not found"
            });
        }


        await category.update(req.body);


        res.json({
            message:"Category updated successfully",
            category
        });


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};



// DELETE CATEGORY
const deleteCategory = async(req,res)=>{

    try{

        const category = await Category.findByPk(req.params.id);


        if(!category){
            return res.status(404).json({
                message:"Category not found"
            });
        }


        await category.destroy();


        res.json({
            message:"Category deleted successfully"
        });


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};



module.exports = {
    createCategory,
    getCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
};