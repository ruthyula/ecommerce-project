// src/components/Footer.tsx
import '../App.css';
import { Link } from 'react-router';


const FOOTER_CATEGORIES = [
  { label: 'All Eco Products', to: '/' },
  { label: '☀️ Solar Gear', to: '/?category=solar' },
  { label: '🎋 Bamboo Essentials', to: '/?category=bamboo' },
  { label: '♻️ Zero Waste', to: '/?category=zero%20waste' },
  { label: '🌱 100% Organic', to: '/?category=organic' },
] as const;

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="eco-footer">
      <button className="eco-back-to-top" onClick={scrollToTop}>
        Back to top
      </button>

      
        
       
        <div className="eco-footer-pledges">
            <div className="pledge-item">
            <span className="pledge-icon">📦</span>
                <div>
                <strong>100% Plastic-Free Packaging</strong>
              <p>Shipped in recycled kraft boxes with water-activated paper tape.</p>
             </div>
            
             </div>
   

    <div className="pledge-item">
      <span className="pledge-icon">🌱</span>
      <div>
        <strong>Carbon-Neutral Delivery</strong>
        <p>Every order offsets 100% of transit emissions through reforestation.</p>
      </div>
    </div>

    <div className="pledge-item">
      <span className="pledge-icon">♻️</span>
      <div>
        <strong>Ethically Sourced Materials</strong>
        <p>Verified bamboo, organic cotton, hemp, and recycled components.</p>
      </div>
    </div>
  </div>

  <div className="eco-footer-links">
    <div className="footer-col">
      <h4>Shop Categories</h4>
       <ul>
            {FOOTER_CATEGORIES.map((category) => (
              <li key={category.label}>
                <Link to={category.to} onClick={scrollToTop}>
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
    </div>

    <div className="footer-col">
      <h4>Your Account</h4>
   <Link to="/" >
              Shop All Products
            </Link>
            <Link to="/orders" >
              Your Orders
            </Link>
            <Link to="/checkout" >
              View Cart
            </Link>
    </div>

    <div className="footer-col">
      <h4>Our Mission</h4>
      <p className="mission-note">
        EcoMart makes sustainable everyday swaps simple, durable, and accessible—helping households cut single-use waste one order at a time.
      </p>
    </div>
  </div>

  <div className="eco-footer-bottom">
    <span>🌿 <strong>EcoMart</strong></span>
    <span>© 2026 EcoMart Sustainable Goods. Built for a cleaner planet.</span>
  </div>

        
    </footer>
  );
}
