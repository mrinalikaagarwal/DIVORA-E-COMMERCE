const { Product, Category, Review, User } = require("../models");


// CREATE PRODUCT
const createProduct = async (req,res)=>{

    try{

        const {
            name,
            description,
            price,
            image,
            stock,
            status,
            categoryId
        } = req.body;


        const product = await Product.create({
            name,
            description,
            price,
            image,
            stock,
            status,
            categoryId
        });


        res.status(201).json({
            message:"Product created successfully",
            product
        });


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};



// GET ALL PRODUCTS WITH CATEGORY + REVIEWS
const getProducts = async(req,res)=>{

    try{

        const products = await Product.findAll({

            include:[
                {
                    model:Category
                },

                {
                    model:Review,
                    as:"reviews",
                    include:[
                        {
                            model:User,
                            as:"user",
                            attributes:["id","full_name"]
                        }
                    ]
                }
            ]

        });


        res.json(products);


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};




// GET SINGLE PRODUCT
const getProductById = async(req,res)=>{

    try{

        const product = await Product.findByPk(
            req.params.id,
            {

                include:[
                    {
                        model:Category
                    },

                    {
                        model:Review,
                        as:"reviews",
                        include:[
                            {
                                model:User,
                                as:"user",
                                attributes:["id","full_name"]
                            }
                        ]
                    }
                ]

            }
        );



        if(!product){

            return res.status(404).json({
                message:"Product not found"
            });

        }


        res.json(product);


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};




// UPDATE PRODUCT
const updateProduct = async(req,res)=>{

    try{

        const product = await Product.findByPk(req.params.id);


        if(!product){

            return res.status(404).json({
                message:"Product not found"
            });

        }


        await product.update(req.body);


        res.json({
            message:"Product updated successfully",
            product
        });


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};




// DELETE PRODUCT
const deleteProduct = async(req,res)=>{

    try{

        const product = await Product.findByPk(req.params.id);


        if(!product){

            return res.status(404).json({
                message:"Product not found"
            });

        }


        await product.destroy();


        res.json({
            message:"Product deleted successfully"
        });


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};



module.exports={
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
};