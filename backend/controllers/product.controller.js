import Product from "../models/product.model.js";
import moment from "moment";


export const getAllProducts = async (req, res) => {
  try {
    const { category, size, color, collection, tags } = req.query;

    let query = {};

    if (category && category !== "ALL") query.category = category;
    if (size && size !== "ALL") query.size = { $in: size.split(",") };
    if (color && color !== "ALL") query.color = { $in: color.split(",") };
    if (collection && collection !== "ALL")
      query.collections = { $in: [collection] };
    if (tags && tags !== "ALL") query.tags = { $in: tags.split(",") }; 
    const products = await Product.find(query);

    res.json({ success: true, data: products });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const getNewProducts = async (req, res) => {
  const { page, limit } = req.query;

  try {
    const newProducts = await Product.find({
      createdAt: { $gte: moment().startOf("week").toDate() },
    })

      .skip((page - 1) * limit)

      .limit(Number(limit));

    const totalProducts = await Product.countDocuments({
      createdAt: { $gte: moment().startOf("week").toDate() },
    });

    res.status(200).json({
      success: true,

      data: newProducts,

      totalPages: Math.ceil(totalProducts / limit),
    });
  } catch (error) {
    console.log("Error in fetching new products:", error.message);

    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const getPreviousYearProducts = async (req, res) => {
  try {
    const currentYear = moment().year();

    const previousYear = currentYear - 1;

    const previousYearProducts = await Product.find({
      createdAt: {
        $gte: moment().month(0).startOf("month").year(previousYear).toDate(),

        $lt: moment().month(11).endOf("month").year(previousYear).toDate(),
      },
    });

    const allProducts = previousYearProducts;

    const menProducts = previousYearProducts.filter(
      (product) => product.category === "men"
    );

    const womenProducts = previousYearProducts.filter(
      (product) => product.category === "women"
    );

    const kidsProducts = previousYearProducts.filter(
      (product) => product.category === "kids"
    );

    res.status(200).json({
      success: true,

      data: {
        all: allProducts,

        men: menProducts,

        women: womenProducts,

        kids: kidsProducts,
      },
    });
  } catch (error) {
    console.log(
      "Error in fetching products from the previous year:",

      error.message
    );

    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const addNewProduct = async (req, res) => {
  const product = req.body;

  if (
    !product.name ||
    !product.price ||
    !product.description ||
    !product.color ||
    !product.size ||
    !product.stock ||
    !product.category ||
    !product.collections ||
    !req.files ||
    req.files.length === 0
  ) {
    return res.status(400).json({
      success: false,

      message:
        "Please provide all required fields including images, category, and collections.",
    });
  }

  const newProduct = new Product({
    name: product.name,

    price: product.price,

    description: product.description,

    color: product.color,

    size: product.size,

    stock: product.stock,

    images: req.files.map((file) => `/uploads/products/${file.filename}`),

    category: product.category,

    collections: product.collections,

    tags: product.tags,
  });

  try {
    await newProduct.save();

    res.status(201).json({ success: true, data: newProduct });
  } catch (error) {
    console.error("Error in Create Product:", error.message);

    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res

        .status(404)

        .json({ success: false, message: "Product not found" });
    }

    res.status(200).json({ success: true, data: product });
  } catch (error) {
    console.error("Error fetching product:", error.message);

    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const getByCollection = async (req, res) => {
  const { collections, page = 1, limit = 10 } = req.query;

  const collectionArray = collections ? [collections] : [];
  try {
    const products = await Product.find({
      collections: { $in: collectionArray },
    })

      .skip((page - 1) * limit)
      .limit(Number(limit));

    const totalProducts = await Product.countDocuments({
      collections: { $in: collectionArray },
    });

    res.json({
      success: true,
      data: products,
      totalPages: Math.ceil(totalProducts / limit),
    });
  } catch (error) {
    console.error("Error fetching products:", error);

    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getUniqueColors = async (req, res) => {
  try {
    const uniqueColors = await Product.aggregate([
      { $unwind: "$color" },
      { $group: { _id: "$color" } },
      { $project: { _id: 0, color: "$_id" } },
    ]);

    if (!uniqueColors || uniqueColors.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No unique colors found",
      });
    }

    res.status(200).json({
      success: true,
      data: uniqueColors.map((doc) => doc.color),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

export const getUniqueCollections = async (req, res) => {
  try {
    const collections = await Product.distinct("collections"); // Fetch unique collections from the 'collections' field
    res.json({ success: true, data: collections });
  } catch (error) {
    console.error("Error fetching unique collections:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const getAllTags = async (req, res) => {
  try {
    // Fetch distinct tags from products
    const tags = await Product.distinct("tags");

    res.json({ success: true, data: tags });
  } catch (error) {
    console.error("Error fetching tags:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
