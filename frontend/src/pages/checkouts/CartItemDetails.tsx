// src/pages/CartItemDetails.tsx
import { apiClient } from '../../api/client';
import dayjs from "dayjs";
import { useState, type ChangeEvent, type KeyboardEvent } from "react";
import { formatMoney } from "../../utils/money";
import { DeliveryOptions } from "./DeliveryOptions";
import { type CartItem, type DeliveryOption } from "../../types/ecommerce";

interface CartItemDetailsProps {
  cartItem: CartItem;
  deliveryOptions: DeliveryOption[];
  loadCart: () => Promise<void>;
}

export function CartItemDetails({
  cartItem,
  deliveryOptions,
  loadCart,
}: CartItemDetailsProps) {
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const [quantity, setQuantity] = useState<number>(cartItem.quantity);

  const selectedDeliveryOption = deliveryOptions.find(
    (deliveryOption) => deliveryOption.id === cartItem.deliveryOptionId,
  );

  if (!cartItem.product || !selectedDeliveryOption) {
    return null;
  }

  const deleteCartItem = async () => {
    await apiClient.delete(
      `/api/cart-items/${cartItem.productId}`,
    );
    await loadCart();
  };

  const updateQuantity = async () => {
    if (isUpdating) {
      await apiClient.put(
        `/api/cart-items/${cartItem.productId}`,
        { quantity },
      );
      await loadCart();
      setIsUpdating(false);
    } else {
      setIsUpdating(true);
    }
  };

  const handleQuantityChange = (event: ChangeEvent<HTMLInputElement>) => {
    setQuantity(Number(event.target.value));
  };

  const handleQuantityKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      updateQuantity();
    } else if (event.key === "Escape") {
      setQuantity(cartItem.quantity);
      setIsUpdating(false);
    }
  };

  return (
    <div className="cart-item-container">
      <div className="delivery-date">
        Delivery date:{" "}
        {dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs).format(
          "dddd, MMMM D",
        )}
      </div>

      <div className="cart-item-details-grid">
        <img
          className="product-image"
          src={cartItem.product.image}
          alt={cartItem.product.name}
        />

        <div className="cart-item-details">
          <div className="product-name">{cartItem.product.name}</div>
          <div className="product-price">
            {formatMoney(cartItem.product.priceCents)}
          </div>
          <div className="product-quantity">
            <span>
              Quantity:{" "}
              {isUpdating ? (
                <input
                  type="number"
                  min={1}
                  className="quantity-textbox"
                  style={{ width: "50px" }}
                  value={quantity}
                  onChange={handleQuantityChange}
                  onKeyDown={handleQuantityKeyDown}
                />
              ) : (
                <span className="quantity-label">{cartItem.quantity}</span>
              )}
            </span>
            <span
              className="update-quantity-link link-primary"
              onClick={updateQuantity}
            >
              {isUpdating ? "Save" : "Update"}
            </span>
            <span
              className="delete-quantity-link link-primary"
              onClick={deleteCartItem}
            >
              Delete
            </span>
          </div>
        </div>

        <DeliveryOptions
          deliveryOptions={deliveryOptions}
          cartItem={cartItem}
          loadCart={loadCart}
        />
      </div>
    </div>
  );
}
