const express = require("express");
const router = express.Router();

const Product = require("../models/Product");

router.get("/search", function (req, res) {
  let search = req.query.search;

  if (search == "") {
    res.send([]);
  } else {
    Product.find()
      .then(function (result) {
        let products = [];

        result.forEach(function (product) {
          if (product.name.toLowerCase().startsWith(search.toLowerCase())) {
            products.push(product);
          }
        });

        res.send(products);
      })
      .catch(function (error) {
        res.send(error);
      });
  }
});

module.exports = router;
