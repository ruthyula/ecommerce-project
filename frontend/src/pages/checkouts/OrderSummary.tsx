// src/pages/OrderSummary.tsx
import { Link } from "react-router";
import { CartItemDetails } from "./CartItemDetails";
import { type CartItem, type DeliveryOption } from "../../types/ecommerce";

interface OrderSummaryProps {
  cart: CartItem[];
  deliveryOptions: DeliveryOption[];
  loadCart: () => Promise<void>;
}

export function OrderSummary({
  cart,
  deliveryOptions,
  loadCart,
}: OrderSummaryProps) {
    
    if (cart.length === 0) {
         return (
      <div className="order-summary">
        <div
          className="empty-cart-container"
          style={{
            padding: "24px",
            border: "1px solid rgb(222, 222, 222)",
            borderRadius: "4px",
          }}
        >
          <p style={{ marginBottom: "14px", fontSize: "16px" }}>
            Your cart is empty.
          </p>
          <Link to="/">
            <button
              className="button-primary"
              style={{ padding: "10px 18px", borderRadius: "6px" }}
            >
              View products
            </button>
          </Link>
        </div>
      </div>
    );
  }
  return (
    <div className="order-summary">
      {deliveryOptions.length > 0 &&
        cart.map((cartItem) => (
          <CartItemDetails
            key={cartItem.productId}
            cartItem={cartItem}
            deliveryOptions={deliveryOptions}
            loadCart={loadCart}
          />
        ))}
    </div>
  );
}
