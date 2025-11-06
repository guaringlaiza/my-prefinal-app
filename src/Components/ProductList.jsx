import React, { useState } from "react";
import "./ProductList.css"; // optional, for styling
import ProductCard from "./ProductCard";
import AddProductForm from "./AddProductForm";
import TotalsDisplay from "./TotalsDisplay";


const ProductList = () => {
  // Default products
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Laptop",
      category: "Electronics",
      price: 45000,
      quantity: 3,
      image: "public/Loptop.jpg",
      description: "High-performance laptop for work and study.",
    },
    {
      id: 2,
      name: "Headphones",
      category: "Accessories",
      price: 1500,
      quantity: 10,
      image: "public/Headphones.jpg",
      description: "Wireless headphones with noise cancellation.",
    },
    {
      id: 3,
      name: "Mouse",
      category: "Accessories",
      price: 700,
      quantity: 4,
      image: "public/Mouse.jpg",
      description: "Ergonomic wireless mouse with long battery life.",
    },
  ]);

  // Increase quantity
  const increaseQty = (id) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // Decrease quantity
  const decreaseQty = (id) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 0
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // Compute subtotal per product
  const computeSubtotal = (price, qty) => price * qty;

  // Compute total of all products
  const total = products.reduce(
    (sum, item) => sum + computeSubtotal(item.price, item.quantity),
    0
  );

  return (
    <div className="product-list-container">
      <h2>Product List</h2>

      <div className="product-list">
  {products.map((product) => (
    <ProductCard
      key={product.id}
      product={product}
      onIncrease={increaseQty}
      onDecrease={decreaseQty}
    />
  ))}
</div>

      <table className="product-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Product Name</th>
            <th>Category</th>
            <th>Price (₱)</th>
            <th>Quantity</th>
            <th>Subtotal (₱)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((item) => (
            <tr
              key={item.id}
              className={item.quantity < 5 ? "low-stock" : ""}
            >
              <td>
                <img src={item.image} alt={item.name} width="60" />
              </td>
              <td>{item.name}</td>
              <td>{item.category}</td>
              <td>{item.price.toLocaleString()}</td>
              <td>{item.quantity}</td>
              <td>{computeSubtotal(item.price, item.quantity).toLocaleString()}</td>
              <td>
                <button onClick={() => increaseQty(item.id)}>+</button>
                <button onClick={() => decreaseQty(item.id)}>-</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="total-section">
        <h3>Total Amount: ₱{total.toLocaleString()}</h3>
      </div>
    </div>
  );
};

export default ProductList;
