const express = require('express');
const router = express.Router();

//Fetching all users
router.get('/', (req, res) => {
    res.send('Fetching all users')
})


//Fetching all users with their id
router.get('/:userId', (req, res) => {
    const id = req.params.userId;
    res.send(`Fetching user with ID: ${id}`)
})


//Add new user to the data
router.post('/', (req, res) => {
    res.send('Adding a new User');
})

module.exports = router;
