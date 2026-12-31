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
          
        >
          <p >
            Your cart is empty.
          </p>
          <Link to="/">
            <button
              className="button-primary"
              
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
