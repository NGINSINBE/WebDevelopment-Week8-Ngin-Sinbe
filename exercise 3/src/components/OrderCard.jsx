import React from "react";

export default function OrderCard({ name, price, quantity, onQuantityChange }) {
  return (
    <div className="order">
      <div>
        <h4>{name}</h4>
        <small>${price.toFixed(2)}</small>
      </div>

      <div className="order-quantity">
        <button
          className="order-button"
          onClick={() => onQuantityChange(quantity - 1)}
          disabled={quantity === 0}
        >
          -
        </button>

        <h4>{quantity}</h4>

        <button
          className="order-button"
          onClick={() => onQuantityChange(quantity + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}