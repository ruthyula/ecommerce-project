// frontend/src/pages/Product.test.tsx
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Product } from './Product';
import { apiClient } from '../../api/client';
import { type Product as ProductType } from '../../types/ecommerce';

vi.mock('../../api/client', () => ({
  apiClient: {
    post: vi.fn(),
  },
}));

const mockProduct: ProductType = {
  id: 'eco-prod-004',
  image: 'images/products/solar-power-bank.jpg',
  name: 'Portable Solar Power Bank - 20,000mAh Waterproof',
  rating: { stars: 4, count: 189 },
  priceCents: 3999,
  keywords: ['solar', 'power bank', 'charger'],
};

describe('Product component', () => {
  const mockLoadCart = vi.fn().mockResolvedValue(undefined);

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders product details and the Solar Powered eco-badge', () => {
    render(<Product product={mockProduct} loadCart={mockLoadCart} />);

    expect(
      screen.getByText('Portable Solar Power Bank - 20,000mAh Waterproof')
    ).toBeInTheDocument();
    expect(screen.getByText('$39.99')).toBeInTheDocument();
    expect(screen.getByText('☀️ Solar Powered')).toBeInTheDocument();
  });

  it('sends selected quantity to the API and refreshes the cart on Add to Cart', async () => {
    const user = userEvent.setup();
    vi.mocked(apiClient.post).mockResolvedValueOnce({ data: [] });

    render(<Product product={mockProduct} loadCart={mockLoadCart} />);

    const quantitySelect = screen.getByRole('combobox');
    await user.selectOptions(quantitySelect, '3');

    const addButton = screen.getByRole('button', { name: /add to cart/i });
    await user.click(addButton);

    expect(apiClient.post).toHaveBeenCalledWith('/api/cart-items', {
      productId: 'eco-prod-004',
      quantity: 3,
    });
    expect(mockLoadCart).toHaveBeenCalledTimes(1);
  });
});
