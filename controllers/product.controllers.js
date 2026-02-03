const productModel = require("../models/product.model");

async function getAllProducts(req, res) {
  try {
    const products = await productModel.find();
    res.status(200).json({ status: "success", data: products });
  } catch (error) {
    res.status(400).json({ status: "fail", message: error.message });
  }
}

async function addNewProd(req, res) {
  try {
    const product = req.body;
    const newProduct = await productModel.insertOne(product);
    res.status(201).json({ status: "success", data: newProduct });
  } catch (error) {
    res.status(400).json({ status: "fail", message: error.message });
  }
}

module.exports ={getAllProducts,addNewProd}