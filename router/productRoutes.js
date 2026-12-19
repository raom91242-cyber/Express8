const express = require('express');
const router = express.Router();
const productController = require('../controller/productController')

//Fetching all product
router.get('/', productController.getProduct)


//Fetching product with Id
router.get('/:id', productController.getProductWithId)

//Add new Products
router.post('/', productController.addNewProduct);

module.exports = router;