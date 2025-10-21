// src/ProductCard.jsx
import React from 'react';

function ProductCard({ product }) {
  // Use the imageUrl provided in the product object, with a fallback
  const imageUrl = product.imageUrl || `https://via.placeholder.com/200x150?text=Product+${product.id}`;

  return (
    <div className="product-card">
      <div className="image-placeholder">
        <img 
          src={imageUrl} 
          alt={product.name} 
          style={{ width: '100%', height: 'auto', borderRadius: '4px' }}
        />
      </div>
      
      <h3>{product.name}</h3>
      <p className="description">{product.description}</p>
      <p className="price">${product.price.toFixed(2)}</p>
      
      <div className="rating">
        Rating: {product.rating} / 5
      </div>

      <button className="add-to-cart-btn">Add to Cart</button>
    </div>
  );
}

export default ProductCard;