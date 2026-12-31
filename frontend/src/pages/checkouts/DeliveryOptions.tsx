import { apiClient } from '../../api/client';
import dayjs from "dayjs";
import { formatMoney } from "../../utils/money";
import { type CartItem, type DeliveryOption } from "../../types/ecommerce";

interface DeliveryOptionsProps {
  deliveryOptions: DeliveryOption[];
  cartItem: CartItem;
  loadCart: () => Promise<void>;
}

export function DeliveryOptions({
  deliveryOptions,
  cartItem,
  loadCart,
}: DeliveryOptionsProps) {
  const updateDeliveryOption = async (deliveryOptionId: string) => {
    await apiClient.put(`/api/cart-items/${cartItem.productId}`, {
      deliveryOptionId,
    });
    await loadCart();
  };

  return (
    <div className="delivery-options">
      <div className="delivery-options-title">Choose a delivery option:</div>
      {deliveryOptions.map((deliveryOption) => {
        let priceString = "FREE Shipping";

        if (deliveryOption.priceCents > 0) {
          priceString = `${formatMoney(deliveryOption.priceCents)} - Shipping`;
        }

        return (
          <div
            key={deliveryOption.id}
            className="delivery-option"
            onClick={() => updateDeliveryOption(deliveryOption.id)}
          >
            <input
              type="radio"
              checked={deliveryOption.id === cartItem.deliveryOptionId}
              onChange={() => {}}
              className="delivery-option-input"
              name={`delivery-option-${cartItem.productId}`}
            />
            <div>
              <div className="delivery-option-date">
                {dayjs(deliveryOption.estimatedDeliveryTimeMs).format(
                  "dddd, MMMM D",
                )}
              </div>
              <div className="delivery-option-price">{priceString}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
