// src/pages/HomePage.tsx
import '../../App.css';
import { Header } from '../../components/Header';

import './HomePage.css';
import { apiClient } from '../../api/client'
import { Footer } from '../../components/footer';
import { useSearchParams } from 'react-router';
import { useEffect, useState } from 'react';
import { ProductsGrid } from './ProductsGrid';
import { type Product, type CartItem } from '../../types/ecommerce';

interface HomePageProps {
  cart: CartItem[];
  loadCart: () => Promise<void>;
}

const ECO_CATEGORIES = [
  { label: '🌿 All Products', value: '' },
  { label: '☀️ Solar', value: 'solar' },
  { label: '🎋 Bamboo', value: 'bamboo' },
  { label: '♻️ Zero Waste', value: 'zero waste' },
  { label: '🌱 Organic', value: 'organic' },
] as const;

export function HomePage({ cart, loadCart }: HomePageProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [showWakeUpBanner, setShowWakeUpBanner] = useState<boolean>(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';

  useEffect(() => {
    setIsLoading(true);
      setShowWakeUpBanner(false);

       const wakeUpTimer = setTimeout(() => {
    setShowWakeUpBanner(true);
  }, 3000);

   const url = search
  ? `/api/products?search=${encodeURIComponent(search)}`
  : '/api/products';

    apiClient.get<Product[]>(url)
      .then((response) => {
        setProducts(response.data);
      })
      .finally(() => {
         clearTimeout(wakeUpTimer);
         setShowWakeUpBanner(false);
        setIsLoading(false);
      });

      return () => {
    clearTimeout(wakeUpTimer);
  };
  }, [search]);

  const selectCategory = (newCategory: string) => {
    const nextParams = new URLSearchParams(searchParams);
    if (newCategory) {
      nextParams.set('category', newCategory);
    } else {
      nextParams.delete('category');
    }
    setSearchParams(nextParams);
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  const filteredProducts = products.filter((product) => {
    const lowerSearch = search.toLowerCase();
    const matchesSearch =
      !search ||
      product.name.toLowerCase().includes(lowerSearch) ||
      product.keywords?.some((keyword) =>
        keyword.toLowerCase().includes(lowerSearch)
      );

    const lowerCategory = category.toLowerCase();
    const matchesCategory =
      !category ||
      product.name.toLowerCase().includes(lowerCategory) ||
      product.keywords?.some((keyword) =>
        keyword.toLowerCase().includes(lowerCategory)
      );

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <title>EcoMart — Sustainable Everyday Essentials</title>

      <Header cart={cart} />

      <div className="home-page">
        {/* EcoMart Hero Banner */}
        <section className="eco-hero-banner">
          <div className="eco-hero-content">
            <span className="eco-hero-tag">🌍 Plastic-Free Living</span>
            <h1 className="eco-hero-title">
              Sustainable Essentials for Everyday Life
            </h1>
            <p className="eco-hero-subtitle">
              Shop biodegradable home goods, reusable drinkware, and solar gear
              with carbon-neutral delivery.
            </p>

            {/* Category Filter Pills */}
            <div className="eco-category-pills">
              {ECO_CATEGORIES.map((item) => {
                const isActive = category === item.value;
                return (
                  <button
                    key={item.label}
                    type="button"
                    className={`eco-pill ${isActive ? 'eco-pill-active' : ''}`}
                    onClick={() => selectCategory(item.value)}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Render Cold-Start Loading Notice */}
        {isLoading && showWakeUpBanner && (
          <div className="eco-wakeup-banner" role="status">
            <span>🌱</span>
            <div>
              <strong>Waking up the EcoMart server...</strong>
              <p>
                Our free-tier backend spins down after inactivity. Initial load
                may take up to 30 seconds—thank you for your patience!
              </p>
            </div>
          </div>
        )}

        {/* Product Grid or Empty State */}
        {!isLoading && filteredProducts.length === 0 ? (
          <div
            className="empty-search-results"
            style={{ textAlign: 'center', padding: '48px 16px' }}
          >
            <p style={{ fontSize: '18px', marginBottom: '16px' }}>
              No eco products matched your current filter
              {search ? ` ("${search}")` : ''}.
            </p>
            <button
              className="button-primary"
              style={{ padding: '10px 18px', borderRadius: '20px' }}
              onClick={clearFilters}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <ProductsGrid products={filteredProducts} loadCart={loadCart} />
        )}
      </div>

      <Footer />
    </>
  );
}