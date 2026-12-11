import React, { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "../ProductComponent/ProductCard";

const ClearanceAuctions = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClearance = async () => {
      try {
        const response = await axios.get("http://localhost:9090/api/product/fetch/all?status=Clearance");
        if (response.data && response.data.products) {
          setProducts(response.data.products);
        }
      } catch (error) {
        console.error("Error fetching clearance auctions", error);
      } finally {
        setLoading(false);
      }
    };
    fetchClearance();
  }, []);

  if (products.length === 0 && !loading) return null;

  return (
    <div id="clearance-section" className="container mt-5 mb-5">
       <style>{`
          .clearance-heading {
             font-family: 'Playfair Display', serif;
             color: #c0392b;
          }
          .clearance-badge {
             background: #c0392b;
             color: white;
             font-size: 0.7rem;
             letter-spacing: 2px;
          }
          .clearance-card-overlay {
             position: absolute;
             top: 15px;
             left: 15px;
             z-index: 10;
          }
       `}</style>
       <div className="d-flex justify-content-between align-items-end mb-4 px-2">
          <div>
             <span className="badge clearance-badge px-3 py-1 mb-2 rounded-pill shadow-sm">
                50% OFF FLASH
             </span>
             <h3 className="clearance-heading display-5 fw-bold mb-0 text-uppercase">
                Second Chance <span style={{ color: '#2c3e50' }}>Spotlight</span>
             </h3>
             <div className="active-section-accent" style={{ background: '#c0392b', width: '80px', height: '4px', borderRadius: '2px', marginTop: '10px' }}></div>
             <p className="text-muted mt-2 mb-0">
                Missed the first round? These premium items are back at exactly <span className="fw-bold text-danger">half their original starting price</span> for a very limited time!
             </p>
          </div>
       </div>
       <div className="row row-cols-1 row-cols-md-3 g-4 px-2">
          {products.map((product) => (
             <div key={product.id} className="position-relative">
                <div className="clearance-card-overlay">
                   <span className="badge bg-danger rounded-pill px-3 shadow-sm border border-light" style={{ fontSize: '0.8rem', fontWeight: '800' }}>
                     <i className="fas fa-bolt me-1"></i> 50% OFF
                   </span>
                </div>
                <ProductCard item={product} />
             </div>
          ))}
       </div>
    </div>
  );
};

export default ClearanceAuctions;
