const express = require("express");
const user = require('./router/usersRoutes');
const product = require('./router/productRoutes')
const cart = require('./router/cartRoutes')


const app = express();

app.use('/api/users', user);
app.use('/api/products', product)
app.use('/api/cart', cart)

app.listen(4000, () => {
    console.log("Server is running on port 3000");
})