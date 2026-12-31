
import { Routes, Route } from 'react-router';
import { HomePage } from './pages/home/HomePage';
import { useEffect, useState } from 'react';
import { apiClient } from './api/client';
import { CheckoutPage } from './pages/checkouts/CheckoutPage';
import { OrdersPage } from './pages/orders/OrdersPage';
import { TrackingPage } from './pages/TrackingPage';
import { NotFoundPage } from './pages/NotFoundPage';
import './App.css'
import {  type CartItem } from '././types/ecommerce';


function App() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const loadCart = async () => {
    try {
      const cartRes = await apiClient.get<CartItem[]>('/api/cart-items?expand=product');
      setCart(cartRes.data);
    } catch (error) {
      console.error('Error fetching cart items:', error);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  return (
    <Routes>
      <Route index element={<HomePage cart={cart} loadCart={loadCart} />} />
            <Route path="checkout" element={<CheckoutPage cart={cart} loadCart={loadCart} />} />      
            <Route path="orders" element={<OrdersPage cart={cart} loadCart={loadCart} />} />
           <Route path="tracking/:orderId/:productId" element={<TrackingPage cart={cart} />}/>
           <Route path="*" element={<NotFoundPage cart={cart} />} />

    </Routes>
  );
}

export default App;
