import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
const MONGO_URI = process.env.MONGO_URI;
mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("Connected to MongoDB Atlas"))
  .catch((err) => console.error("MongoDB Connection Error:", err));
const ProductSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  supplier: String,
});
const StockSchema = new mongoose.Schema({
  stockIn: Number,
  stockOut: Number,
  date: { type: Date, default: Date.now },
});
const AlertSchema = new mongoose.Schema({
  lowStockLevel: Number,
  date: { type: Date, default: Date.now },
});
const SupplierSchema = new mongoose.Schema({
  name: String,
  contactInfo: String,
});
const RoleSchema = new mongoose.Schema({
  role: { type: String, enum: ["admin", "staff"], required: true },
});
const Product = mongoose.model("Product", ProductSchema);
const Stock = mongoose.model("Stock", StockSchema);
const Alert = mongoose.model("Alert", AlertSchema);
const Supplier = mongoose.model("Supplier", SupplierSchema);
const Role = mongoose.model("Role", RoleSchema);
app.post("/api/products", async (req, res) => {
  try {
    const { name, category, price, supplier } = req.body;
    const product = new Product({ name, category, price, supplier });
    await product.save();
    res.status(201).json({ success: true, message: "Product saved", product });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});
app.post("/api/stock", async (req, res) => {
  try {
    const { stockIn, stockOut } = req.body;
    const stock = new Stock({ stockIn, stockOut });
    await stock.save();
    res.status(201).json({ success: true, message: "Stock updated", stock });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});
app.post("/api/alerts", async (req, res) => {
  try {
    const { lowStockLevel } = req.body;
    const alert = new Alert({ lowStockLevel });
    await alert.save();
    res.status(201).json({ success: true, message: "Alert set", alert });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});
app.post("/api/suppliers", async (req, res) => {
  try {
    const { name, contactInfo } = req.body;
    const supplier = new Supplier({ name, contactInfo });
    await supplier.save();
    res.status(201).json({ success: true, message: "Supplier saved", supplier });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});
app.post("/api/roles", async (req, res) => {
  try {
    const { role } = req.body;
    const userRole = new Role({ role });
    await userRole.save();
    res.status(201).json({ success: true, message: "Role assigned", userRole });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));