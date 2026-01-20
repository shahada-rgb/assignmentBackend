const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());

function readProducts() {
    const data = fs.readFileSync("./products.json");
    return JSON.parse(data);
}

function writepro(data) {
    fs.writeFileSync("./products.json", JSON.stringify(data, null, 2));
}

app.get('/',(req,res)=>{
    res.send("api is succesfully running")
})

app.get("/getproducts", (req, res) => {
    const products = readProducts();
    res.status(200).json(products);
});

app.post("/addproduct", (req, res) => {
    const products = readProducts();
    const newpro = req.body;

    products.push(newpro);
    writepro(products);

    res.status(200).json({
        message: "product added",
        product: newpro
    });
});

app.delete("/deleteproduct/:id", (req, res) => {
    const products = readProducts();
    const id = parseInt(req.params.id);

    const filteredProducts = products.filter(p => p.productId !== id);

    writepro(filteredProducts);
    res.json({ message: `Product with ID ${id} deleted successfully` });
});

app.put("/updateproduct/:id", (req, res) => {
    const products = readProducts();
    const id = parseInt(req.params.id);

    const product = products.find(p => p.productId === id);

    if (product) {
        product.description = "Preferred by Both Vegetarians and Non Vegetarians";
        writepro(products);
        res.json({ message: "Product updated successfully", product });
    } else {
        res.status(404).json({ message: "Product not found" });
    }
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});
