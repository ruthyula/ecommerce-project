import { apiClient } from '../../api/client';
import { formatMoney } from "../../utils/money";
import dayjs from 'dayjs';
import { Link } from 'react-router';
import { useState, useEffect, Fragment } from 'react';
import { Header } from '../../components/Header';
import { Footer } from '../../components/footer';
import './OrdersPage.css';
import { type CartItem, type Order } from '../../types/ecommerce';

interface OrdersPageProps {
  cart: CartItem[];
  loadCart: () => Promise<void>;
}

export function OrdersPage({ cart, loadCart }: OrdersPageProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    apiClient.get<Order[]>('/api/orders?expand=products')
      .then((response) => {
        setOrders(response.data);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const addToCart = async (productId: string) => {
    await apiClient.post('/api/cart-items', {
      productId,
      quantity: 1,
    });
    await loadCart();
  };

  return (
    <>
      <title>Orders</title>

      <Header cart={cart} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        {!isLoading && orders.length === 0 ? (
          <div
            className="empty-orders-container"
            style={{
              padding: '24px',
              border: '1px solid rgb(222, 222, 222)',
              borderRadius: '4px',
            }}
          >
            <p style={{ marginBottom: '14px', fontSize: '16px' }}>
              You haven&apos;t placed any orders yet.
            </p>
            <Link to="/">
              <button
                className="button-primary"
                style={{ padding: '10px 18px', borderRadius: '6px' }}
              >
                Start shopping
              </button>
            </Link>
          </div>
        ) : (
          <div className="orders-grid">
            {orders.map((order) => {
              return (
                <div key={order.id} className="order-container">
                  <div className="order-header">
                    <div className="order-header-left-section">
                      <div className="order-date">
                        <div className="order-header-label">Order Placed:</div>
                        <div>{dayjs(order.orderTimeMs).format('MMMM D')}</div>
                      </div>
                      <div className="order-total">
                        <div className="order-header-label">Total:</div>
                        <div>{formatMoney(order.totalCostCents)}</div>
                      </div>
                    </div>

                    <div className="order-header-right-section">
                      <div className="order-header-label">Order ID:</div>
                      <div>{order.id}</div>
                    </div>
                  </div>

                  <div className="order-details-grid">
                    {order.products.map((orderProduct) => {
                      return (
                        <Fragment key={orderProduct.product.id}>
                          <div className="product-image-container">
                            <img
                              src={orderProduct.product.image}
                              alt={orderProduct.product.name}
                            />
                          </div>

                          <div className="product-details">
                            <div className="product-name">
                              {orderProduct.product.name}
                            </div>
                            <div className="product-delivery-date">
                              Arriving on:{' '}
                              {dayjs(
                                orderProduct.estimatedDeliveryTimeMs
                              ).format('MMMM D')}
                            </div>
                            <div className="product-quantity">
                              Quantity: {orderProduct.quantity}
                            </div>
                            <button
                              className="buy-again-button button-primary"
                              onClick={() => addToCart(orderProduct.product.id)}
                            >
                              <img
                                className="buy-again-icon"
                                src="images/icons/buy-again.png"
                                alt="Buy again"
                              />
                              <span className="buy-again-message">
                                Add to Cart
                              </span>
                            </button>
                          </div>

                          <div className="product-actions">
                            <Link
                              to={`/tracking/${order.id}/${orderProduct.product.id}`}
                            >
                              <button className="track-package-button button-secondary">
                                Track package
                              </button>
                            </Link>
                          </div>
                          
                        </Fragment>
                      );
                    })}
                  </div>
                </div>
              );
            })}
            
          </div>
        )}
        
      </div>
      <Footer />
    </>
  );
}