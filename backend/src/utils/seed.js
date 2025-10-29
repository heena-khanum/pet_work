import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/User.js";
import Shop from "../models/Shop.js";
import Product from "../models/Product.js";
import dummyData from "./dummyData.js";

dotenv.config();

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  await User.deleteMany();
  await Shop.deleteMany();
  await Product.deleteMany();

  const users = await User.insertMany(dummyData.users);
  dummyData.products.forEach(p => {
    p.shop = dummyData.shops[0]._id;
  });
  const shops = await Shop.insertMany(dummyData.shops);
  const products = await Product.insertMany(dummyData.products);

  console.log("Dummy data seeded!");
  process.exit();
};

seed();