// src/pages/NotFoundPage.tsx
import { Link } from 'react-router';
import { Header } from '../components/Header';
import { type CartItem } from '../types/ecommerce';

interface NotFoundPageProps {
  cart: CartItem[];
}

export function NotFoundPage({ cart }: NotFoundPageProps) {
  return (
    <>
      <title>404 - Page Not Found</title>

      <Header cart={cart} />

      <div
        className="not-found-page"
        
      >
        <h1 >404</h1>
        <p >
          Sorry, the page you are looking for does not exist.
        </p>
        <Link to="/">
          <button
            className="button-primary"
           
          >
            Back to Home
          </button>
        </Link>
      </div>
    </>
  );
}
