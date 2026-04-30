// const fs =  require("fs");

// fs.readFile ("data.txt", "utf8", function(error, data){
//     if (error){
//         console.log("Error reading file: ", error);
//     } else {
//         console.log("File Content : ", data);
//     }
// });

// const fs = require("fs");

// const data = "this line was written by node.js";

// fs.writeFile("output.txt", data , function(error){
//     if (error){
//         console.log(error);
//     } else {
//         console.log("File written successfully")
//     }
// });

// const http = require("http");

// const server = http.createServer(function(request, response){
//     // response.write("Hello from my first Server");
//     // response.end();
//     if(request.url === "/"){
//         response.write("Welcome to my home page");
//         response.end();
//     } else if (request.url === "/about"){
//         response.write("This is about page for my website, Hi I'm Nayan Chourey. I am a backend learner")
//         response.end();
//     } else {
//         response.write("404 - Page not Found");
//         response.end();
//     }

// });

// server.listen(3000,"127.0.0.1", function(){
//     console.log("Server is running on port 3000");
// });

// const express = require("express");
// const app = express();

// const products = [
//         {id : 1, name : "Laptop", price : 65000},
//         {id : 2, name : "Phone", price : 49000},
//         {id : 3, name : "HeadPhone", price : 4500}
//     ];

// app.get ("/", (req, res) => {
//     res.send("Welcome to my express server");
// });

// app.get("/about", (req, res) => {
//     res.send("Hi I am Nayan Chourey, I am a backend lerner");
// });

// app.get("/products", (req, res) => {
//     res.json("Products page");
// });

// app.get("/product", (req, res) => {
//     const products = [
//         {id : 1, name : "Laptop", price : 65000},
//         {id : 2, name : "Phone", price : 49000},
//         {id : 3, name : "HeadPhone", price : 4500},
//     ];
//     res.send(products);
// })

// app.get("/products/:id",(req, res) => {
//     const id = req.params.id;
//     res.json({message: `You requested product by ${id}`});
// });

// app.get("/products/:id", (req, res) => {

//     const id = Number(req.params.id);
//     const product = products.find(product => product.id === id);

//     if(product){
//         res.json(product);
//     } else {
//         res.status(404).json({message : "Product not found"});
//     };
// });

// app.listen(3000, () => {
//     console.log("Express server running on port : 3000");
// });


// const express = require("express");
// const app = express();

// app.use(express.json());

// const products = [
//     { id: 1, name: "Laptop", price: 65000 },
//     { id: 2, name: "Phone", price: 49000 },
//     { id: 3, name: "HeadPhone", price: 4500 }
// ];

// // GET all products
// app.get("/products", (req, res) => {
//     res.json(products);
// })

// // GET single product
// app.get("/products/:id", (req, res) => {
//     const id = Number(req.params.id);
//     const product = products.find(product => product.id === id );
    
//     if (product) {
//         res.json(product);
//     } else {
//         res.status(404).json({message : "Product not found"})
//     }
// } );

// // POST - Create new Product 
// app.post("/products", (req, res) => {
//     const newProduct = req.body;
//     products.push(newProduct);
//     res.status(201).json({message : "Product Created", product : newProduct});
// });

// // PUT - Update a Product 

// app.put("/products/:id", (req, res) => {
//     const id = Number(req.params.id);
//     const idex = products.findIndex(product => product.id === id);
//     if (index !== -1){
//         products[index] = {...products[index], ...req.body};
//         res.status(201).json({message : "Product Updated", product : products[index]});
//     } else {
//         res.status(404).json({message : "Product not found"});
//     };
// });

// // Delete - delete a product

// app.delete("/products/:id", (req, res) => {
//     const id = Number(req.params.id);
//     const index = products.findIndex(product => product.id === id);
//     if (index !== -1){
//         products.splice(index, 1);
//         res.json({message : "product deleted"});
//     } else {
//         res.status(404).json({message : "product not found"});
//     };
// });

// app.get("/", (req, res) => {
//     res.send("Welcome to my express server");
// });

// app.get("/about", (req, res) => {
//     res.send("Hi I am Nayan Chourey, I am a backend learner");
// });

// app.listen(3000, () => {
//     console.log("Express server running on port: 3000");
// });



// const express = require("express");
// const app = express();

// const orders = [
//     { id: 1, customer: "Nayan", amount: 1500, status: "delivered" },
//     { id: 2, customer: "Aryan", amount: 800, status: "pending" },
//     { id: 3, customer: "Rahul", amount: 3200, status: "delivered" },
//     { id: 4, customer: "Priya", amount: 450, status: "cancelled" },
//     { id: 5, customer: "Amit", amount: 2100, status: "pending" }
// ];

// app.get("/orders", (req, res) => {
//     res.status(200).json(orders);
// });

// app.get("/orders/delivered", (req, res) => {
//     const getDeliveredOrders = orders
//     .filter(delivered => delivered.status === "delivered")
//     .map(order => `${order.customer} paid ₹${order.amount}` );

//     res.json(getDeliveredOrders);
// })

// app.get("/orders/summary", (req, res) => {
//     const totalOrder = orders.length;
    
//     const deliveredOrders = orders.filter(order => order.status === "delivered");
//     const deliveredCount = deliveredOrders.length;
    
//     const pending = orders.filter(order => order.status === "pending").length;
//     const cancelled = orders.filter(order => order.status === "cancelled").length;

//     let totalRevenue = 0;
//     deliveredOrders.forEach(order => {
//         totalRevenue = totalRevenue + order.amount;
//     });

//     res.json({ totalOrder, deliveredCount, pending, cancelled, totalRevenue });
// });

// app.get("/orders/highest", (req, res) => {
//     const highestAmount = orders.filter(amt => amt.amount)
//     .sort((a, b) => b.amount - a.amount) [0];

//     res.json({highestAmount});

// })

// app.get("/orders/search", (req, res) => {
//     const name = req.query.customer;
//     const filtered = orders.filter(names => names.customer === name);

//     res.json({filtered});
// })

// app.listen(3000, () => {
//     console.log("Express server running on port: 3000");
// })


// const e = require("express");
// const express = require("express");
// const mongoose = require("mongoose");
// const app = express();

// app.use(express.json());

// // connect to mongoDB 

// mongoose.connect("mongodb+srv://nayan:nayan1234@learning.v4pfeny.mongodb.net/shopDB") 
// .then(() => console.log("MongoDB connected"))
// .catch(err => console.log("Connection Error:", err));

// // Product Schema
// const productSchema = new mongoose.Schema({
//     name : String,
//     price : Number,
//     inStock : Boolean
// });

// // Product Model 
// const Product = new mongoose.model("Product", productSchema);

// // Get all Products 
// app.get("/products", async(req, res) => {
//     try{
//         const products = await Product.find();
//         res.json(products, products.length);
//     } catch(err) {
//         res.status(500).json({message : err.message });
//     }
// });

// // Post - Create Product

// app.post("/products", async (req, res) => {
//     try{
//         const product = new Product(req.body);
//         await product.save();
//         res.status(201).json(product);
//     } catch (err) {
//         res.status(500).json({message: err.message});
//     };
// });

// // GET single product by ID
// app.get("/products/:id", async (req, res) => {
//     try {
//         const product = await Product.findById(req.params.id);
//         if (product){
//             res.json(product);
//         } else {
//             res.status(404).json({message : "Product not Found"});
//         }
//     } catch (err) {
//         res.status(500).json({message : err.messge});
//     };
// })

// // PUT to replace the existing data
// app.put("/products/:id", async(req, res) => {
//     try {
//         const product = await Product.findByIdAndUpdate(req.params.id, req.body, {new : true});
//         if (product){
//             res.json(product);
//         } else {
//             res.status(404).json({ message: "Product not found" });
//         }
//     } catch(err) {
//        res.status(500).json({ message: err.message });
//     }
// });


// app.listen(3000, () => {
//     console.log("Server is running on port 3000")
// });


const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb+srv://nayan:nayan1234@learning.v4pfeny.mongodb.net/taskDB")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log("Connection error:", err));

// Routes
const taskRoutes = require("./routes/tasks");
app.use("/tasks", taskRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});