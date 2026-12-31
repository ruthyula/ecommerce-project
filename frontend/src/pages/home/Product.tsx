// src/pages/Product.tsx
import { apiClient } from '../../api/client'
import { useState } from 'react';
import { formatMoney } from '../../utils/money';
import { type Product as ProductType } from '../../types/ecommerce';

interface ProductProps {
  product: ProductType;
  loadCart: () => Promise<void>;
}
interface EcoBadgeInfo {
  label: string;
  className: string;
}

export function Product({ product, loadCart }: ProductProps) {
  const [quantity, setQuantity] = useState<number>(1);
  const [showAdded, setShowAdded] = useState<boolean>(false);

  const addToCart = async () => {
    await apiClient.post('/api/cart-items', {
      productId: product.id,
      quantity,
    });
    await loadCart();

    setShowAdded(true);
    setTimeout(() => {
      setShowAdded(false);
    }, 2000);
  };

  const selectQuantity = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const quantitySelected = Number(event.target.value);
    setQuantity(quantitySelected);
  };

  const getEcoBadge = (keywords?: string[]): EcoBadgeInfo => {
  if (!keywords) {
    return { label: '♻️ Plastic-Free', className: 'badge-plastic-free' };
  }
  if (keywords.includes('solar')) {
    return { label: '☀️ Solar Powered', className: 'badge-solar' };
  }
  if (
    keywords.includes('bamboo') ||
    keywords.includes('compostable') ||
    keywords.includes('biodegradable')
  ) {
    return { label: '🌱 Biodegradable', className: 'badge-bio' };
  }
  if (
    keywords.includes('organic cotton') ||
    keywords.includes('beeswax') ||
    keywords.includes('cork') ||
    keywords.includes('hemp')
  ) {
    return { label: '🍃 100% Organic', className: 'badge-organic' };
  }
  return { label: '💧 Reusable', className: 'badge-reusable' };
};
  const badge = getEcoBadge(product.keywords);

  return (
    <div className="product-container">
      <div className="product-image-container">
        <img
          className="product-image"
          src={product.image}
          alt={product.name}
        />
      </div>

      <div className="product-name limit-text-to-2-lines">
        {product.name}
        
      </div>
    

<div className={`eco-badge ${badge.className}`}>
  {badge.label}
</div>

      <div className="product-rating-container">
        <img
          className="product-rating-stars"
          src={`images/ratings/rating-${product.rating.stars * 10}.png`}
          alt={`${product.rating.stars} stars`}
        />
        <div className="product-rating-count link-primary">
          {product.rating.count}
        </div>
      </div>

      <div className="product-price">
        {formatMoney(product.priceCents)}
      </div>

      <div className="product-quantity-container">
        <select value={quantity} onChange={selectQuantity}>
          {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
            <option key={num} value={num}>
              {num}
            </option>
          ))}
        </select>
      </div>

      <div className="product-spacer"></div>

      <div
        className="added-to-cart"
        style={{ opacity: showAdded ? 1 : 0 }}
      >
        <img src="images/icons/checkmark.png" alt="Checkmark" />
        Added
      </div>

      <button
        className="add-to-cart-button button-primary"
        onClick={addToCart}
      >
        Add to Cart
      </button>
    </div>
  );
}
