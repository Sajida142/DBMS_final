const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
  "mongodb+srv://root:Root12345@cluster0.0ki0oat.mongodb.net/?appName=Cluster0"
)
.then(() => {
  console.log("MongoDB Connected ✅");
})
.catch((err) => {
  console.log(err);
});

app.get("/", (req,res)=>{
  res.json({
    message:"Node Backend Running 🚀"
  });
});
app.post("/wishlist", async (req, res) => {

    const item = await Wishlist.create({
        userId: req.body.userId,
        productId: req.body.productId
    });

    res.json(item);
});

app.get("/wishlist", async (req, res) => {

    const data = await Wishlist.find();

    res.json(data);
});
app.get("/addtest", async (req,res)=>{
    const item = await Wishlist.create({
        userId:2,
        productId:1
    });
    res.json(item);
});
app.get("/wishlist/:userId", async (req, res) => {

    try {

        const wishlist = await Wishlist.find({
            userId: Number(req.params.userId)
        });

        const response = await axios.get(
            "http://localhost:8081/products"
        );

        const products = response.data;

        const productIds = wishlist.map(
            item => item.productId
        );

        const userProducts = products.filter(
            product =>
                productIds.includes(
                    Number(product.id)
                )
        );

        res.json(userProducts);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Error"
        });

    }

});
app.delete("/wishlist/:userId/:productId", async (req, res) => {

    await Wishlist.deleteOne({
        userId: Number(req.params.userId),
        productId: Number(req.params.productId)
    });

    res.json({
        message: "Deleted"
    });

});
app.listen(5000,()=>{
  console.log("Server running on port 5000");
});
const WishlistSchema = new mongoose.Schema({
    userId: Number,
    productId: Number
});

const Wishlist = mongoose.model(
    "Wishlist",
    WishlistSchema
);