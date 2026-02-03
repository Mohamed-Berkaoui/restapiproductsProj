const express = require("express");
const connectToDb = require("./config/connectToDb");
const productModel = require("./models/product.model");
const {getAllProducts,addNewProd} = require("./controllers/product.controllers");

const server = express();

server.use(express.json());



server.post("/product", addNewProd);



server.get("/", getAllProducts);

async function deleteprod(req, res) {
  try {
    const params = req.params;
    const deletedProd = await productModel.deleteOne({ _id: params.id });
    res.status(200).json({ status: "success", data: deletedProd });
  } catch (error) {
    res.status(400).json({ status: "fail", message: error.message });
  }
}

server.delete("/product/:id", deleteprod);

async function updateprod(req, res) {
  try {
    const params = req.params;
    const dataToupdate = req.body;
    const updatedProd = await productModel.updateOne(
      { _id: params.id },
      dataToupdate,
    );
    res.status(200).json({ status: "success", data: updatedProd });
  } catch (error) {
    res.status(400).json({ status: "fail", message: error.message });
  }
}
server.put("/product/:id", updateprod);

server.listen(3000, function () {
  console.log("server runnig");
  connectToDb();
});
