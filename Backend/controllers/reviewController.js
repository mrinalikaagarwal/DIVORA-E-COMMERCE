const { Review, Product, User } = require("../models");

// CREATE REVIEW
const createReview = async (req, res) => {
  try {
    const {
      userId,
      productId,
      rating,
      comment
    } = req.body;

    const product = await Product.findByPk(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    const review = await Review.create({
      userId,
      productId,
      rating,
      comment,
      status: "active"
    });

    res.status(201).json({
      message: "Review added successfully",
      review
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// GET PRODUCT REVIEWS
const getProductReviews = async (req, res) => {
  try {

    const { productId } = req.params;

    console.log("Product ID:", productId);

    const reviews = await Review.findAll({
      where: {
        productId: productId
      },
      include: [
        {
          model: User,
          attributes: ["id", "full_name", "email"]
        },
        {
          model: Product,
          attributes: ["id", "name"]
        }
      ]
    });

    res.json({
      reviews
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// DELETE REVIEW
const deleteReview = async (req, res) => {
  try {

    const review = await Review.findByPk(req.params.id);

    if (!review) {
      return res.status(404).json({
        message: "Review not found"
      });
    }

    await review.destroy();

    res.json({
      message: "Review deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


module.exports = {
  createReview,
  getProductReviews,
  deleteReview
};