import React, { useState, useEffect } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import './App.css';

const products = [
  { id: 1, name: 'Product 1', price: 100, insteadOf: 200 },
  { id: 2, name: 'Product 2', price: 200, insteadOf: 250 },
  { id: 3, name: 'Product 3', price: 300, insteadOf: 400 },
];

function App() {
  const [cart, setCart] = useState([]);

  // استرجاع البيانات من localStorage عند تحميل الصفحة
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  function addToCart(product) {
    setCart(prevCart => {
      const updatedCart = [...prevCart, product];
      localStorage.setItem('cart', JSON.stringify(updatedCart)); // تحديث localStorage هنا كمان
      return updatedCart;
    });
    toast.success(`${product.name} added to cart!`);
  }

  return (
    <div className="App">
      <Toaster />
      {/* Display products */}
      {products.map(product => (
        <div key={product.id}>
          <h2>{product.name}</h2>
          <p>
            Price: ${product.price}{' '}
            <span style={{ textDecoration: 'line-through', color: 'red' }}>
              ${product.insteadOf}
            </span>
          </p>
          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      ))}

      <h2>Shopping Cart</h2>
      {cart.length}
      <ul>
        {cart.map(item => (
          <li key={item.id}>
            {item.name} - ${item.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

