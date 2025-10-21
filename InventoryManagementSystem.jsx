import React, { useState } from "react";
import axios from "axios";
import "./InventoryManagementSystem.css";
const API_URL = "https://your-vercel-backend.vercel.app/api";
const InventoryManagementSystem = () => {
  const [product, setProduct] = useState({
    name: "",
    category: "",
    price: "",
    supplier: "",
  });
  const [stock, setStock] = useState({ stockIn: "", stockOut: "" });
  const [alert, setAlert] = useState({ lowStockLevel: "" });
  const [supplier, setSupplier] = useState({ name: "", contactInfo: "" });
  const [role, setRole] = useState({ role: "" });
  const handleApiSubmit = async (e, data, endpoint) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_URL}/${endpoint}`, data);
      alert(`${res.data.message}`);
    } catch (err) {
      alert(`Error: ${err.response?.data?.error || err.message}`);
    }
  };
  return (
    <div className="inventory-container">
      <header>
        <h1>Inventory Management System</h1>
      </header>
      <main>
        <section className="form-section">
          <h2>Product Management</h2>
          <form onSubmit={(e) => handleApiSubmit(e, product, "products")}>
            <label>Product Name:</label>
            <input
              type="text"
              name="name"
              value={product.name}
              onChange={(e) =>
                setProduct({ ...product, [e.target.name]: e.target.value })
              }
              required
            />
            <label>Category:</label>
            <input
              type="text"
              name="category"
              value={product.category}
              onChange={(e) =>
                setProduct({ ...product, [e.target.name]: e.target.value })
              }
              required
            />
            <label>Price:</label>
            <input
              type="number"
              name="price"
              value={product.price}
              onChange={(e) =>
                setProduct({ ...product, [e.target.name]: e.target.value })
              }
              required
            />
            <label>Supplier:</label>
            <input
              type="text"
              name="supplier"
              value={product.supplier}
              onChange={(e) =>
                setProduct({ ...product, [e.target.name]: e.target.value })
              }
              required
            />
            <button type="submit">Save Product</button>
          </form>
        </section>
        <section className="form-section">
          <h2>Stock Tracking</h2>
          <form onSubmit={(e) => handleApiSubmit(e, stock, "stock")}>
            <label>Stock In:</label>
            <input
              type="number"
              name="stockIn"
              value={stock.stockIn}
              onChange={(e) =>
                setStock({ ...stock, [e.target.name]: e.target.value })
              }
            />
            <label>Stock Out:</label>
            <input
              type="number"
              name="stockOut"
              value={stock.stockOut}
              onChange={(e) =>
                setStock({ ...stock, [e.target.name]: e.target.value })
              }
            />
            <button type="submit">Update Stock</button>
          </form>
        </section>
        <section className="form-section">
          <h2>Restock Alerts</h2>
          <form onSubmit={(e) => handleApiSubmit(e, alert, "alerts")}>
            <label>Low Stock Level:</label>
            <input
              type="number"
              name="lowStockLevel"
              value={alert.lowStockLevel}
              onChange={(e) =>
                setAlert({ ...alert, [e.target.name]: e.target.value })
              }
              required
            />
            <button type="submit">Set Alert</button>
          </form>
        </section>
        <section className="form-section">
          <h2>Supplier Management</h2>
          <form onSubmit={(e) => handleApiSubmit(e, supplier, "suppliers")}>
            <label>Supplier Name:</label>
            <input
              type="text"
              name="name"
              value={supplier.name}
              onChange={(e) =>
                setSupplier({ ...supplier, [e.target.name]: e.target.value })
              }
              required
            />
            <label>Contact Info:</label>
            <input
              type="text"
              name="contactInfo"
              value={supplier.contactInfo}
              onChange={(e) =>
                setSupplier({ ...supplier, [e.target.name]: e.target.value })
              }
              required
            />
            <button type="submit">Save Supplier</button>
          </form>
        </section>
        <section className="form-section">
          <h2>User Roles</h2>
          <form onSubmit={(e) => handleApiSubmit(e, role, "roles")}>
            <label>Select Role:</label>
            <select
              name="role"
              value={role.role}
              onChange={(e) =>
                setRole({ ...role, [e.target.name]: e.target.value })
              }
              required
            >
              <option value="">Choose role</option>
              <option value="admin">Admin</option>
              <option value="staff">Staff</option>
            </select>
            <button type="submit">Assign Role</button>
          </form>
        </section>
      </main>
    </div>
  );
};
export default InventoryManagementSystem;