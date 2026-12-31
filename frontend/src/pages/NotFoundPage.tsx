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
        style={{
          maxWidth: '600px',
          margin: '120px auto 0',
          padding: '0 20px',
          textAlign: 'center',
        }}
      >
        <h1 style={{ fontSize: '48px', marginBottom: '12px' }}>404</h1>
        <p style={{ fontSize: '18px', marginBottom: '24px', color: '#555' }}>
          Sorry, the page you are looking for does not exist.
        </p>
        <Link to="/">
          <button
            className="button-primary"
            style={{ padding: '10px 20px', borderRadius: '6px' }}
          >
            Back to Home
          </button>
        </Link>
      </div>
    </>
  );
}
