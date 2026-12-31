// src/pages/TrackingPage.tsx
import { apiClient } from '../api/client';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { Header } from '../components/Header';
import { Footer } from '../components/footer';
import { type CartItem, type Order } from '../types/ecommerce';
import './TrackingPage.css';

interface TrackingPageProps {
  cart: CartItem[];
}

export function TrackingPage({ cart }: TrackingPageProps) {
  const { orderId, productId } = useParams<{
    orderId: string;
    productId: string;
  }>();

  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!orderId) return;

    apiClient.get<Order[]>('/api/orders?expand=products')
      .then((response) => {
        const matchingOrder =
          response.data.find((o) => o.id === orderId) || null;
        setOrder(matchingOrder);
      });
  }, [orderId]);

  if (!order) {
    return null;
  }

  const orderProduct = order.products.find(
    (item) => item.product.id === productId
  );

  if (!orderProduct) {
    return null;
  }

  // Calculate delivery progress percentage
  const totalDeliveryTimeMs =
    orderProduct.estimatedDeliveryTimeMs - order.orderTimeMs;
  const timePassedMs = dayjs().valueOf() - order.orderTimeMs;

  let deliveryPercent = (timePassedMs / totalDeliveryTimeMs) * 100;
  if (deliveryPercent > 100) {
    deliveryPercent = 100;
  } else if (deliveryPercent < 0) {
    deliveryPercent = 0;
  }

  const isPreparing = deliveryPercent < 33;
  const isShipped = deliveryPercent >= 33 && deliveryPercent < 100;
  const isDelivered = deliveryPercent === 100;

  return (
    <>
      <title>Tracking</title>
      <link rel="icon" type="image/svg+xml" href="/tracking-favicon.png" />

      <Header cart={cart} />

      <div className="tracking-page">
        <div className="order-tracking">
          <Link className="back-to-orders-link link-primary" to="/orders">
            View all orders
          </Link>

          <div className="delivery-date">
            {deliveryPercent >= 100 ? 'Delivered on ' : 'Arriving on '}
            {dayjs(orderProduct.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
          </div>

          <div className="product-info">{orderProduct.product.name}</div>

          <div className="product-info">Quantity: {orderProduct.quantity}</div>

          <img
            className="product-image"
            src={`/${orderProduct.product.image}`}
            alt={orderProduct.product.name}
          />

          <div className="progress-labels-container">
            <div
              className={`progress-label ${isPreparing ? 'current-status' : ''}`}
            >
              Preparing
            </div>
            <div
              className={`progress-label ${isShipped ? 'current-status' : ''}`}
            >
              Shipped
            </div>
            <div
              className={`progress-label ${isDelivered ? 'current-status' : ''}`}
            >
              Delivered
            </div>
          </div>

          <div className="progress-bar-container">
            <div
              className="progress-bar"
              style={{ width: `${deliveryPercent}%` }}
            ></div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
