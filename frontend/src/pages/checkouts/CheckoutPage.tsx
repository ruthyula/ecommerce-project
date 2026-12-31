import { Link } from "react-router";
import { apiClient } from '../../api/client';

import { useEffect, useState } from "react";

import {
  type CartItem,
  type DeliveryOption,
    type PaymentSummary as PaymentSummaryType,
} from "../../types/ecommerce";
import { OrderSummary } from "./OrderSummary";
import { PaymentSummary } from "./PaymentSummary";
import "./checkout-header.css";
import "./CheckoutPage.css";

interface CheckoutPageProps {
  cart: CartItem[];
  loadCart: () => Promise<void>;
}

export function CheckoutPage({ cart, loadCart }: CheckoutPageProps) {
  const [deliveryOptions, setDeliveryOptions] = useState<DeliveryOption[]>([]);
  const [paymentSummary, setPaymentSummary] = useState<PaymentSummaryType| null>(null);

 

useEffect(() => {
  apiClient
  .get<DeliveryOption[]>(
      "/api/delivery-options?expand=estimatedDeliveryTime"
    )
    .then((response) => {
      setDeliveryOptions(response.data);
    });
}, []);

useEffect(() => {
  apiClient
  .get<PaymentSummaryType>("/api/payment-summary")
    .then((response) => {
      setPaymentSummary(response.data);
    });
}, [cart]); // Re-fetches whenever items, quantities, or delivery options update

  // Calculate total cart quantity dynamically
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <title>Checkout</title>
      <div className="checkout-header">
        <div className="header-content">
          <div className="checkout-header-left-section">
            <Link to="/">
              <img className="logo" src="images/logo.png" alt="Logo" />
              <img
                className="mobile-logo"
                src="images/mobile-logo.png"
                alt="Mobile Logo"
              />
            </Link>
          </div>

          <div className="checkout-header-middle-section">
            Checkout (
            <Link className="return-to-home-link" to="/">
              {totalQuantity} items
            </Link>
            )
          </div>

          <div className="checkout-header-right-section">
            <img
              src="images/icons/checkout-lock-icon.png"
              alt="Checkout Lock"
            />
          </div>
        </div>
      </div>

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary
            cart={cart}
            deliveryOptions={deliveryOptions}
            loadCart={loadCart}
          />

            <PaymentSummary
            paymentSummary={paymentSummary}
            loadCart={loadCart}
          />
        </div>
      </div>

    
    </>
  );
}
