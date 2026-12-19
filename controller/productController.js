const getProduct = (req, res) => {
    res.send('Fetching all products');
};

const getProductWithId = (req, res) => {
    const id = req.params.id;
    res.send(`Fetching  product with ID: ${id}`);
}

const addNewProduct = (req, res) => {
    res.send('Adding a new products')
}


module.exports = {
    getProduct,
    getProductWithId,
    addNewProduct
}