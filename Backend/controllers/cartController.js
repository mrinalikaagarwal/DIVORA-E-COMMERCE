
const {
    Cart,
    CartItem,
    Product
} = require("../models");


// ==========================================
// ADD PRODUCT TO CART
// ==========================================

const addToCart = async (req, res) => {

    try {

        const userId = req.user.id;

        const {
            productId,
            quantity
        } = req.body;


        if (!productId) {

            return res.status(400).json({
                message: "Product ID is required"
            });

        }


        const itemQuantity = Number(quantity) || 1;


        if (itemQuantity < 1) {

            return res.status(400).json({
                message: "Quantity must be at least 1"
            });

        }


        // Find active cart
        let cart = await Cart.findOne({

            where: {
                userId: userId,
                status: "active"
            }

        });


        // Create cart if not exists
        if (!cart) {

            cart = await Cart.create({

                userId: userId,
                status: "active"

            });

        }


        // Find product
        const product = await Product.findByPk(
            Number(productId)
        );


        if (!product) {

            return res.status(404).json({
                message: "Product not found"
            });

        }


        // Check stock
        if (product.stock < itemQuantity) {

            return res.status(400).json({
                message: "Insufficient stock"
            });

        }


        // Check existing item
        let existingItem = await CartItem.findOne({

            where: {

                cartId: cart.id,
                productId: Number(productId)

            }

        });


        // Existing item
        if (existingItem) {

            const newQuantity =
                Number(existingItem.quantity) +
                itemQuantity;


            if (newQuantity > product.stock) {

                return res.status(400).json({

                    message:
                        "Requested quantity exceeds available stock"

                });

            }


            existingItem.quantity = newQuantity;

            existingItem.price = product.price;

            await existingItem.save();


            return res.json({

                message: "Cart quantity updated",

                cartItem: existingItem

            });

        }


        // Create new item
        const cartItem = await CartItem.create({

            cartId: cart.id,

            productId: Number(productId),

            quantity: itemQuantity,

            price: product.price

        });


        return res.status(201).json({

            message: "Product added to cart",

            cartItem: cartItem

        });


    } catch (error) {

        console.log(
            "ADD TO CART ERROR:",
            error
        );


        return res.status(500).json({

            message: error.message

        });

    }

};



// ==========================================
// GET LOGGED-IN USER CART
// ==========================================

const getCart = async (req, res) => {

    try {

        const userId = req.user.id;


        const cart = await Cart.findOne({

            where: {

                userId: userId,

                status: "active"

            },

            include: {

                model: CartItem,

                as: "items",

                include: {

                    model: Product,

                    as: "product"

                }

            }

        });


        if (!cart) {

            return res.json({

                id: null,

                userId: userId,

                status: "active",

                items: []

            });

        }


        return res.json(cart);


    } catch (error) {

        console.log(
            "GET CART ERROR:",
            error
        );


        return res.status(500).json({

            message: error.message

        });

    }

};



// ==========================================
// UPDATE CART ITEM QUANTITY
// ==========================================

const updateCartItem = async (req, res) => {

    try {

        const userId = req.user.id;

        const itemId = Number(req.params.id);

        const quantity = Number(req.body.quantity);


        console.log(
            "UPDATE CART:",
            {
                userId,
                itemId,
                quantity
            }
        );


        // Validate item ID
        if (!itemId) {

            return res.status(400).json({

                message: "Cart item ID is required"

            });

        }


        // Validate quantity
        if (!quantity || quantity < 1) {

            return res.status(400).json({

                message: "Quantity must be at least 1"

            });

        }


        // Find cart item of logged-in user
        const item = await CartItem.findOne({

            where: {

                id: itemId

            },

            include: {

                model: Cart,

                as: "cart",

                where: {

                    userId: userId,

                    status: "active"

                }

            }

        });


        if (!item) {

            return res.status(404).json({

                message: "Cart item not found"

            });

        }


        console.log(
            "CART ITEM FOUND:",
            {
                id: item.id,
                cartId: item.cartId,
                productId: item.productId
            }
        );


        // Find product
        const product = await Product.findByPk(
            Number(item.productId)
        );


        if (!product) {

            console.log(
                "PRODUCT NOT FOUND FOR CART ITEM:",
                {
                    cartItemId: item.id,
                    productId: item.productId
                }
            );


            return res.status(404).json({

                message:
                    `Product not found for cart item ${item.id}`

            });

        }


        // Stock validation
        if (quantity > Number(product.stock)) {

            return res.status(400).json({

                message:
                    `Only ${product.stock} items available in stock`

            });

        }


        // Update quantity
        item.quantity = quantity;

        item.price = product.price;

        await item.save();


        // Return updated item
        const updatedItem = await CartItem.findByPk(

            item.id,

            {

                include: {

                    model: Product,

                    as: "product"

                }

            }

        );


        return res.json({

            message: "Quantity updated",

            item: updatedItem

        });


    } catch (error) {

        console.log(
            "UPDATE CART ERROR:",
            error
        );


        return res.status(500).json({

            message: error.message

        });

    }

};



// ==========================================
// REMOVE CART ITEM
// ==========================================

const removeCartItem = async (req, res) => {

    try {

        const userId = req.user.id;

        const itemId = Number(req.params.id);


        const item = await CartItem.findOne({

            where: {

                id: itemId

            },

            include: {

                model: Cart,

                as: "cart",

                where: {

                    userId: userId,

                    status: "active"

                }

            }

        });


        if (!item) {

            return res.status(404).json({

                message: "Cart item not found"

            });

        }


        await item.destroy();


        return res.json({

            message: "Item removed from cart"

        });


    } catch (error) {

        console.log(
            "REMOVE CART ERROR:",
            error
        );


        return res.status(500).json({

            message: error.message

        });

    }

};



// ==========================================
// EXPORT
// ==========================================

module.exports = {

    addToCart,

    getCart,

    updateCartItem,

    removeCartItem

};
