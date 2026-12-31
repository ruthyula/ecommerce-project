// server.ts
import express, { type Request, type Response } from 'express';
import cors from 'cors';
import crypto from 'crypto';
import {
  type Product,
  type CartItem,
  type DeliveryOption,
  type Order,
  type OrderProduct,
  type PaymentSummary,
} from './types/ecommerce';
import { loadStore, saveStore } from './storage';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/images', express.static('images'));

const products: Product[] = [
  {
    id: "eco-prod-001",
    image: "images/products/reusable-water-bottle.jpg",
    name: "Reusable Stainless Steel Water Bottle - 750ml",
    rating: { stars: 4.5, count: 342 },
    priceCents: 2499,
    keywords: ["water bottle", "stainless steel", "reusable", "hydration", "kitchen"]
  },
  {
    id: "eco-prod-002",
    image: "images/products/bamboo-toothbrush-set.jpg",
    name: "Biodegradable Bamboo Toothbrush Set - 4 Pack",
    rating: { stars: 4.5, count: 518 },
    priceCents: 1199,
    keywords: ["toothbrush", "bamboo", "bathroom", "oral care", "zero waste"]
  },
  {
    id: "eco-prod-003",
    image: "images/products/reusable-shopping-bag.jpg",
    name: "Organic Cotton Reusable Shopping Tote Bag",
    rating: { stars: 4.5, count: 214 },
    priceCents: 1450,
    keywords: ["tote bag", "shopping bag", "cotton", "reusable", "apparel"]
  },
  {
    id: "eco-prod-004",
    image: "images/products/solar-power-bank.jpg",
    name: "Portable Solar Power Bank - 20,000mAh Waterproof",
    rating: { stars: 4, count: 189 },
    priceCents: 3999,
    keywords: ["solar", "power bank", "charger", "electronics", "outdoor"]
  },
  {
    id: "eco-prod-005",
    image: "images/products/compost-bin.jpg",
    name: "Countertop Kitchen Compost Bin with Charcoal Filter",
    rating: { stars: 4.5, count: 412 },
    priceCents: 2895,
    keywords: ["compost", "kitchen", "bin", "zero waste", "garden"]
  },
  {
    id: "eco-prod-006",
    image: "images/products/metal-straw-set.jpg",
    name: "Reusable Stainless Steel Straw Set with Cleaning Brush",
    rating: { stars: 5, count: 630 },
    priceCents: 999,
    keywords: ["straws", "metal", "stainless steel", "kitchen", "reusable"]
  },
  {
    id: "eco-prod-007",
    image: "images/products/beeswax-wraps.jpg",
    name: "Organic Beeswax Food Wraps - Assorted 3 Pack",
    rating: { stars: 4.5, count: 275 },
    priceCents: 1650,
    keywords: ["beeswax", "food wraps", "kitchen", "storage", "plastic free"]
  },
  {
    id: "eco-prod-008",
    image: "images/products/bamboo-cutlery-set.jpg",
    name: "Travel Bamboo Cutlery Set with Carry Pouch",
    rating: { stars: 4.5, count: 194 },
    priceCents: 1399,
    keywords: ["cutlery", "bamboo", "utensils", "travel", "kitchen"]
  },
  {
    id: "eco-prod-009",
    image: "images/products/recycled-notebook.jpg",
    name: "100% Recycled Kraft Paper Spiral Notebook - 2 Pack",
    rating: { stars: 4.5, count: 156 },
    priceCents: 1299,
    keywords: ["notebook", "recycled paper", "stationery", "office", "journal"]
  },
  {
    id: "eco-prod-010",
    image: "images/products/solar-led-lantern.jpg",
    name: "Collapsible Solar LED Camping & Emergency Lantern",
    rating: { stars: 4.5, count: 308 },
    priceCents: 2199,
    keywords: ["solar", "lantern", "led", "camping", "outdoor", "lights"]
  },
  {
    id: "eco-prod-011",
    image: "images/products/reusable-coffee-cup.jpg",
    name: "Reusable Bamboo Fiber Travel Coffee Cup - 16 oz",
    rating: { stars: 4, count: 241 },
    priceCents: 1599,
    keywords: ["coffee cup", "bamboo", "mug", "reusable", "kitchen"]
  },
  {
    id: "eco-prod-012",
    image: "images/products/compostable-trash-bags.jpg",
    name: "100% Compostable Plant-Based Trash Bags - 50 Count",
    rating: { stars: 4.5, count: 489 },
    priceCents: 1749,
    keywords: ["trash bags", "compostable", "biodegradable", "kitchen", "home"]
  },
  {
    id: "eco-prod-013",
    image: "images/products/recycled-pens.jpg",
    name: "Recycled Kraft & Wheat Straw Ballpoint Pens - 12 Pack",
    rating: { stars: 4, count: 112 },
    priceCents: 899,
    keywords: ["pens", "recycled", "stationery", "office", "school"]
  },
  {
    id: "eco-prod-014",
    image: "images/products/cork-yoga-mat.jpg",
    name: "Non-Slip Natural Cork & Tree Rubber Yoga Mat",
    rating: { stars: 5, count: 387 },
    priceCents: 5499,
    keywords: ["yoga mat", "cork", "fitness", "sports", "exercise"]
  },
  {
    id: "eco-prod-015",
    image: "images/products/organic-cotton-tshirt.jpg",
    name: "Unisex 100% Organic Fair-Trade Cotton T-Shirt",
    rating: { stars: 4.5, count: 295 },
    priceCents: 2200,
    keywords: ["tshirt", "organic cotton", "apparel", "clothing", "shirts"],
    type: "clothing",
    sizeChartLink: "images/clothing-size-chart.png"
  },
  {
    id: "eco-prod-016",
    image: "images/products/hemp-backpack.jpg",
    name: "Handwoven Sustainable Hemp Fiber Everyday Backpack",
    rating: { stars: 4.5, count: 163 },
    priceCents: 4599,
    keywords: ["backpack", "hemp", "bags", "travel", "accessories"]
  },
  {
    id: "eco-prod-017",
    image: "images/products/solar-garden-light.jpg",
    name: "Outdoor Waterproof Solar Pathway Garden Lights - 6 Pack",
    rating: { stars: 4, count: 534 },
    priceCents: 3299,
    keywords: ["solar", "garden lights", "outdoor", "patio", "home"]
  },
  {
    id: "eco-prod-018",
    image: "images/products/eco-dish-brush.jpg",
    name: "Natural Bamboo & Sisal Bristle Kitchen Dish Brush",
    rating: { stars: 4.5, count: 267 },
    priceCents: 950,
    keywords: ["dish brush", "bamboo", "cleaning", "kitchen", "zero waste"]
  },
  {
    id: "eco-prod-019",
    image: "images/products/reusable-food-bags.jpg",
    name: "Leakproof Reusable Silicone Food Storage Bags - 6 Pack",
    rating: { stars: 4.5, count: 441 },
    priceCents: 1999,
    keywords: ["food bags", "silicone", "storage", "kitchen", "reusable"]
  },
  {
    id: "eco-prod-020",
    image: "images/products/eco-laundry-strips.jpg",
    name: "Plastic-Free Eco Laundry Detergent Sheets - 60 Loads",
    rating: { stars: 4.5, count: 615 },
    priceCents: 1850,
    keywords: ["laundry", "detergent", "cleaning", "plastic free", "home"]
  }
];
  // ... paste the rest of your 20 eco products here ...


const deliveryOptions: DeliveryOption[] = [
  { id: '1', deliveryDays: 7, priceCents: 0 },
  { id: '2', deliveryDays: 3, priceCents: 499 },
  { id: '3', deliveryDays: 1, priceCents: 999 },
];

// Load persisted cart & orders on startup
const store = await loadStore();

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const getEstimatedDeliveryMs = (days: number, baseTimeMs: number = Date.now()): number =>
  baseTimeMs + days * MS_PER_DAY;

// 1. Get all products (supports ?search=keyword)
app.get('/api/products', (req: Request, res: Response<Product[]>) => {
  const search = typeof req.query.search === 'string' ? req.query.search.toLowerCase() : '';
  if (!search) {
    res.json(products);
    return;
  }

  const filtered = products.filter(
    (product) =>
      product.name.toLowerCase().includes(search) ||
      product.keywords?.some((k) => k.toLowerCase().includes(search))
  );
  res.json(filtered);
});

// 2. Get delivery options (supports ?expand=estimatedDeliveryTime)
app.get('/api/delivery-options', (req: Request, res: Response<DeliveryOption[]>) => {
  if (req.query.expand === 'estimatedDeliveryTime') {
    const expanded: DeliveryOption[] = deliveryOptions.map((option) => ({
      ...option,
      estimatedDeliveryTimeMs: getEstimatedDeliveryMs(option.deliveryDays),
    }));
    res.json(expanded);
    return;
  }
  res.json(deliveryOptions);
});

// 3. Get current cart (supports ?expand=product)
app.get('/api/cart-items', (req: Request, res: Response<CartItem[]>) => {
  if (req.query.expand === 'product') {
    const expandedCart: CartItem[] = store.cart.map((item) => ({
      ...item,
      product: products.find((p) => p.id === item.productId),
    }));
    res.json(expandedCart);
    return;
  }
  res.json(store.cart);
});

// 4. Add item to cart
app.post('/api/cart-items', async (req: Request, res: Response) => {
  const { productId, quantity = 1 } = req.body as {
    productId?: string;
    quantity?: number;
  };

  if (!productId) {
    res.status(400).json({ error: 'productId is required' });
    return;
  }

  const existingItem = store.cart.find((item) => item.productId === productId);
  if (existingItem) {
    existingItem.quantity += Number(quantity);
  } else {
    store.cart.push({
      productId,
      quantity: Number(quantity),
      deliveryOptionId: '1',
    });
  }

  await saveStore(store);
  res.status(201).json(store.cart);
});

// 5. Update item quantity or delivery option (supports PUT & PATCH)
const updateCartItem = async (req: Request<{ productId: string }>, res: Response) => {
  const { productId } = req.params;
  const { quantity, deliveryOptionId } = req.body as {
    quantity?: number;
    deliveryOptionId?: string;
  };

  const item = store.cart.find((i) => i.productId === productId);
  if (!item) {
    res.status(404).json({ error: 'Item not in cart' });
    return;
  }

  if (quantity !== undefined) item.quantity = Number(quantity);
  if (deliveryOptionId !== undefined) item.deliveryOptionId = deliveryOptionId;

  await saveStore(store);
  res.json(store.cart);
};
app.put('/api/cart-items/:productId', updateCartItem);
app.patch('/api/cart-items/:productId', updateCartItem);

// 6. Remove item from cart
app.delete(
  '/api/cart-items/:productId',
  async (req: Request<{ productId: string }>, res: Response<CartItem[]>) => {
    const { productId } = req.params;
    store.cart = store.cart.filter((item) => item.productId !== productId);

    await saveStore(store);
    res.json(store.cart);
  }
);

// 7. Get payment summary totals
app.get('/api/payment-summary', (_req: Request, res: Response<PaymentSummary>) => {
  let totalItems = 0;
  let productCostCents = 0;
  let shippingCostCents = 0;

  store.cart.forEach((item) => {
    const product = products.find((p) => p.id === item.productId);
    const deliveryOption = deliveryOptions.find((d) => d.id === item.deliveryOptionId);

    if (product) {
      totalItems += item.quantity;
      productCostCents += product.priceCents * item.quantity;
    }
    if (deliveryOption) {
      shippingCostCents += deliveryOption.priceCents;
    }
  });

  const totalCostBeforeTaxCents = productCostCents + shippingCostCents;
  const taxCents = Math.round(totalCostBeforeTaxCents * 0.1);
  const totalCostCents = totalCostBeforeTaxCents + taxCents;

  res.json({
    totalItems,
    productCostCents,
    shippingCostCents,
    totalCostBeforeTaxCents,
    taxCents,
    totalCostCents,
  });
});

// 8. Place order & get orders (supports ?expand=products)
app.post('/api/orders', async (_req: Request, res: Response) => {
  if (store.cart.length === 0) {
    res.status(400).json({ error: 'Cart is empty' });
    return;
  }

  const orderTimeMs = Date.now();
  let productCostCents = 0;
  let shippingCostCents = 0;

  const orderProducts: OrderProduct[] = store.cart.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    const deliveryOption =
      deliveryOptions.find((d) => d.id === item.deliveryOptionId) || deliveryOptions[0];

    if (product) productCostCents += product.priceCents * item.quantity;
    shippingCostCents += deliveryOption.priceCents;

    return {
      productId: item.productId,
      quantity: item.quantity,
      estimatedDeliveryTimeMs: getEstimatedDeliveryMs(deliveryOption.deliveryDays, orderTimeMs),
    };
  });

  const subtotal = productCostCents + shippingCostCents;
  const totalCostCents = subtotal + Math.round(subtotal * 0.1);

  const newOrder: Order = {
    id: crypto.randomUUID(),
    orderTimeMs,
    totalCostCents,
    products: orderProducts,
  };

  store.orders.unshift(newOrder);
  store.cart = [];

  await saveStore(store);
  res.status(201).json(newOrder);
});

app.get('/api/orders', (req: Request, res: Response<Order[]>) => {
  if (req.query.expand === 'products') {
    const expandedOrders: Order[] = store.orders.map((order) => ({
      ...order,
      products: order.products.map((op) => ({
        ...op,
        product: products.find((p) => p.id === op.productId),
      })),
    }));
    res.json(expandedOrders);
    return;
  }
  res.json(store.orders);
});

//const PORT = 3000;
//app.listen(PORT, () => {
 // console.log(`Server running on http://localhost:${PORT}`);
//});
const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});