const express = require('express');
const router = express.Router();

//fetching cart from userid
router.get('/:userId', (req, res) => {
    const id = req.params.userId;
    res.send(`Fetching cart for user with ID: ${id}`)
})

//Adding new product to the cart from user with userId
router.post('/:userId', (req, res) => {
    const id = req.params.userId;
    res.send(`Adding product to cart for user with ID: ${id}`)
})

module.exports = router;


