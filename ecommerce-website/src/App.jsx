// src/App.jsx
import React from 'react';
import ProductCard from './ProductCard';
import './App.css'; // Import the CSS file

// Mock data for at least 15 products with image URLs
const productsData = [
  { id: 1, name: 'Premium Wireless Headphones', description: 'Noise-cancelling, 20-hour battery.', price: 99.99, rating: 4.5, imageUrl: 'https://static3.webx.pk/files/509/Images/sony-wh-1000xm4-wireless-premium-noise-canceling-overhead-he-509-2117650-240624081639855.png' },
  { id: 2, name: 'Smart Fitness Watch', description: 'Tracks heart rate, steps, and sleep.', price: 49.99, rating: 4.2, imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUu8MAHm947RDuSGpkd3gWordObNeyoT4Yiw&s' },
  { id: 3, name: '4K Ultra HD Monitor', description: '27-inch display, vibrant colors.', price: 299.00, rating: 4.7, imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCJCTAdhCSk9_6VOs0uGZ76QTsV2GKma9BDg&s' },
  { id: 4, name: 'Ergonomic Office Chair', description: 'Adjustable lumbar support, mesh back.', price: 149.50, rating: 4.0, imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnwm313C9ABPZGO2WyXphnmf6GYcqZ76rypg&s' },
  { id: 5, name: 'Portable Power Bank (10000mAh)', description: 'Fast charging for all devices.', price: 25.00, rating: 4.6, imageUrl: 'https://cubeonline.pk/cdn/shop/files/Anker-PowerCore-10000-PD-Redux-22.5W-Portable-Power-Bank_800x.webp?v=1730881211' },
  { id: 6, name: 'Mechanical Gaming Keyboard', description: 'RGB backlighting, tactile keys.', price: 75.99, rating: 4.8, imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvWqCcNOumTuqAHEiWYkdwM6OUyvKEwdP9dA&s' },
  { id: 7, name: 'Stainless Steel Water Bottle', description: 'Keeps drinks cold for 24 hours.', price: 19.99, rating: 4.4, imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVpBGSp0E3AbNnu6fjVvTxByOIngoK0RfrqA&s' },
  { id: 8, name: 'High-Speed USB-C Hub', description: '7-in-1 adapter for laptops.', price: 35.50, rating: 4.1, imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsbzFX3x60t_AGkjDr9kBETjbqbWRYbrsTMQ&s' },
  { id: 9, name: 'Classic Black Backpack', description: 'Water-resistant, fits 15-inch laptop.', price: 55.00, rating: 4.3, imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrmgPbtkssaA7lQsUEbsHvxjZvdUct0dAlvg&s' },
  { id: 10, name: 'Digital Camera (Mirrorless)', description: '24MP sensor, 4K video recording.', price: 599.00, rating: 4.9, imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZyRW8BduR9l6aC1GVgr9JVvnU0GWrsvTVQg&s' },
  { id: 11, name: 'Set of 3 Cooking Pans', description: 'Non-stick surface, induction safe.', price: 79.99, rating: 3.9, imageUrl: 'https://via.placeholder.com/200x150?text=Cooking+Pans' },
  { id: 12, name: 'LED Desk Lamp', description: 'Dimmable, adjustable color temperature.', price: 22.50, rating: 4.5, imageUrl: 'https://via.placeholder.com/200x150?text=Desk+Lamp' },
  { id: 13, name: 'Premium Coffee Maker', description: 'Brew 12 cups in minutes.', price: 89.00, rating: 4.2, imageUrl: 'https://via.placeholder.com/200x150?text=Coffee+Maker' },
  { id: 14, name: 'Noise Isolating Earbuds', description: 'Secure fit, great for workouts.', price: 39.99, rating: 4.7, imageUrl: 'https://via.placeholder.com/200x150?text=Earbuds' },
  { id: 15, name: 'Compact Bluetooth Speaker', description: 'Powerful bass, waterproof design.', price: 59.99, rating: 4.6, imageUrl: 'https://via.placeholder.com/200x150?text=Speaker' },
];

function App() {
  return (
    <div className="ecom-app">
      <header className="main-header">
        <h1>Tech Mart 🛒</h1>
        <nav>
          <a href="#">Home</a>
          <a href="#">Categories</a>
          <a href="#">Cart (0)</a>
        </nav>
      </header>

      <main className="product-listing">
        <h2>Featured Products</h2>
        <div className="product-grid">
          {productsData.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>

      <footer className="main-footer">
        &copy; 2024 Tech Mart. All rights reserved.
      </footer>
    </div>
  );
}

export default App;