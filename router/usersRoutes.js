const express = require('express');
const router = express.Router();
const userController = require('../controller/userController')

//Fetching all users
router.get('/', userController.getUser)


//Fetching all users with their id
router.get('/:userId', userController.getUserWithId)


//Add new user to the data
router.post('/', userController.addNewUser)

module.exports = router;
