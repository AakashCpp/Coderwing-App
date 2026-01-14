import express from "express";

import {
  getAllProducts,
  getProductById, // just to save the time
  createProduct,
} from "../controllers/product.controllers.js";

const router = express.Router();

//get the products from the db
router.get("/", getAllProducts);

//create a product in the db
router.post("/", createProduct);

export default router;
