import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import CategoryNavigator from "../CategoryComponent/CategoryNavigator";

const LiveTimer = ({ endDate }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = Number(endDate) - new Date().getTime();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    const timer = setInterval(calculateTimeLeft, 1000);
    calculateTimeLeft();
    return () => clearInterval(timer);
  }, [endDate]);

  return (
    <div className="live-timer-container">
      <div className="live-dot-pulse"></div>
      <div className="timer-segments">
        <span className="segment">{timeLeft.days}d</span>
        <span className="segment">{timeLeft.hours.toString().padStart(2, '0')}h</span>
        <span className="segment">{timeLeft.minutes.toString().padStart(2, '0')}m</span>
        <span className="segment text-warning">{timeLeft.seconds.toString().padStart(2, '0')}s</span>
      </div>
      <style jsx>{`
        .live-timer-container {
          position: absolute;
          top: 15px;
          right: 15px;
          background: rgba(44, 62, 80, 0.95);
          backdrop-filter: blur(8px);
          padding: 8px 16px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 10px;
          box-shadow: 0 8px 25px rgba(0,0,0,0.3);
          z-index: 5;
          opacity: 0;
          visibility: hidden;
          transform: translateY(-10px);
          transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
        }

        .premium-product-card:hover .live-timer-container {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .live-dot-pulse {
          width: 8px;
          height: 8px;
          background: #e74c3c;
          border-radius: 50%;
          animation: pulse 1.5s infinite;
        }

        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(231, 76, 60, 0.7); }
          70% { box-shadow: 0 0 0 10px rgba(231, 76, 60, 0); }
          100% { box-shadow: 0 0 0 0 rgba(231, 76, 60, 0); }
        }

        .timer-segments {
          color: white;
          font-family: monospace;
          font-weight: 700;
          font-size: 0.9rem;
          display: flex;
          gap: 4px;
        }
        .segment { letter-spacing: 0.5px; }
      `}</style>
    </div>
  );
};

const ProductCard = (product) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/product/${product.item.id}/category/${product.item.category.id}`);
  };

  const descriptionToShow = (description, maxLength) => {
    if (description.length <= maxLength) {
      return description;
    } else {
      const truncatedText = description.substring(0, maxLength);
      return truncatedText + "...";
    }
  };

  return (
    <div className="col">
      <style>{`
        .premium-product-card {
          background: white;
          border-radius: 16px;
          overflow: hidden;
          transition: all 0.3s ease;
          border: 1px solid #f0f0f0;
          height: 100%;
          display: flex;
          flex-direction: column;
          position: relative;
          cursor: pointer;
        }
        
        .premium-product-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
          border-color: #e0e0e0;
        }
        
        .product-image-wrapper {
          position: relative;
          overflow: hidden;
          background: #fafafa;
          padding: 24px;
          height: 340px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .product-image-wrapper img {
          max-height: 100%;
          max-width: 100%;
          object-fit: contain;
          transition: transform 0.4s ease;
        }
        
        .premium-product-card:hover .product-image-wrapper img {
          transform: scale(1.05);
        }
        
        .category-badge {
          display: inline-block;
          padding: 6px 14px;
          background: #2c3e50;
          color: white;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 12px;
        }
        
        .product-body {
          padding: 24px;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
        }
        
        .product-title {
          font-size: 20px;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 12px;
          line-height: 1.3;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
        }
        
        .product-description {
          font-size: 14px;
          color: #7f8c8d;
          line-height: 1.6;
          margin-bottom: 16px;
          flex-grow: 1;
        }
        
        .product-footer {
          padding: 20px 24px;
          background: #fafafa;
          border-top: 1px solid #f0f0f0;
        }
        
        .footer-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
        }
        
        .price-section {
          display: flex;
          flex-direction: column;
        }
        
        .price-label {
          font-size: 12px;
          color: #7f8c8d;
          font-weight: 500;
          margin-bottom: 4px;
        }
        
        .price-amount {
          font-size: 26px;
          font-weight: 700;
          color: #2c3e50;
          margin: 0;
        }
        
        .bid-button {
          padding: 12px 28px;
          background: #2c3e50;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
          white-space: nowrap;
          display: inline-block;
        }
        
        .bid-button:hover {
          background: #34495e;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(44, 62, 80, 0.3);
          color: white;
        }
        
        @media (max-width: 768px) {
          .product-image-wrapper { height: 280px; }
          .product-title { font-size: 18px; }
          .price-amount { font-size: 22px; }
          .footer-content { flex-direction: column-reverse; gap: 12px; }
          .bid-button { width: 100%; text-align: center; }
        }
      `}</style>
      
      <div className="premium-product-card" onClick={handleCardClick}>
        <div className="product-image-wrapper">
          <LiveTimer endDate={product.item.endDate} />
          <img
            src={product.item.image1?.startsWith("http") ? product.item.image1 : "http://localhost:9090/api/product/" + product.item.image1}
            alt={product.item.name}
            onError={(e) => {
              e.target.onerror = null; 
              // Using a subtle premium gray placeholder - No more repetitive circuit boards
              e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23f1f5f9'/%3E%3Cpath d='M30 40h40v30H30z' fill='%23cbd5e1'/%3E%3C/svg%3E"; 
            }}
          />
        </div>

        <div className="product-body">
          <div className="category-badge">
            <CategoryNavigator
              item={{
                id: product.item.category.id,
                name: product.item.category.name,
              }}
            />
          </div>
          
          <h5 className="product-title">
            {product.item.name}
          </h5>
          
          <p className="product-description">
            {descriptionToShow(product.item.description, 50)}
          </p>
        </div>
        
        <div className="product-footer">
          <div className="footer-content">
            <div className="price-section">
              <span className="price-label">Starting Price</span>
              <h4 className="price-amount">₹{product.item.price}</h4>
            </div>
            
            <button
              className="bid-button"
              onClick={(e) => {
                e.stopPropagation();
                handleCardClick();
              }}
            >
              Start Bid
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;