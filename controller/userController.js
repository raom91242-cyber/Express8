const getUser = (req, res) => {
    res.send('Fetching all users')
}

const getUserWithId = (req, res) => {
    const id = req.params.userId;
    res.send(`Fetching u,ser with ID: ${id}`)
}

const addNewUser = (req, res) => {
    res.send('Adding a new User');
}

module.exports = {
    getUser,
    getUserWithId,
    addNewUser
}