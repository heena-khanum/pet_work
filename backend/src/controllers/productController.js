import Product from "../models/Product.js";

export const getProducts = async (req, res) => {
  const { shop, category, q } = req.query;
  let filter = {};

  if (shop) filter.shop = shop;
  if (category) filter.category = category;
  if (q) filter.name = { $regex: q, $options: "i" };

  const products = await Product.find(filter);
  res.json(products);
};