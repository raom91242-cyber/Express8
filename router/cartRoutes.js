const express = require('express');
const router = express.Router();
const cartController = require('../controller/cartController')

//fetching cart from userid
router.get('/:userId', cartController.getCart);

//Adding new product to the cart from user with userId
router.post('/:userId', cartController.addNewProduct)

module.exports = router;


