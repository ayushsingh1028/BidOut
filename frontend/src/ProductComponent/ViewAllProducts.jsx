import { useState, useEffect } from "react";
import axios from "axios";
import React from "react";

const ViewAllProducts = () => {
  const [allProducts, setAllProducts] = useState([]);

  useEffect(() => {
    const getAllProducts = async () => {
      const allProducts = await retrieveAllProducts();
      if (allProducts) {
        setAllProducts(allProducts.products);
      }
    };

    getAllProducts();
  }, []);

  const retrieveAllProducts = async () => {
    const response = await axios.get(
      "http://localhost:9090/api/product/fetch/all?status="
    );
    console.log(response.data);
    return response.data;
  };

  const getStatusColor = (status) => {
    switch(status?.toLowerCase()) {
      case 'active': return 'bg-success';
      case 'sold': return 'bg-primary';
      case 'expired': return 'bg-danger';
      case 'pending': return 'bg-warning';
      default: return 'bg-secondary';
    }
  };

  return (
    <div className="mt-3" style={{ fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;600;700&display=swap');
        
        .heading-font {
          font-family: 'Playfair Display', serif !important;
          font-weight: 700 !important;
        }
        
        .premium-all-products-card {
           background: white;
           border: none;
           box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
           border-radius: 12px !important;
           overflow: hidden;
        }
        
        .premium-all-products-header {
          background: linear-gradient(135deg, #2c3e50 0%, #4b6584 100%);
          padding: 2rem;
          border-bottom: none;
        }
        
        .table-all-products-premium {
          border-collapse: separate;
          border-spacing: 0;
          font-family: 'Inter', sans-serif;
        }
        
        .table-all-products-premium thead th {
          background: #f8fafc;
          color: #64748b;
          font-weight: 700;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 1px;
          padding: 1.25rem 1rem;
          border-bottom: 2px solid #f1f5f9;
          position: sticky;
          top: 0;
          z-index: 10;
        }
        
        .table-all-products-premium tbody tr {
          transition: all 0.2s ease;
        }
        
        .table-all-products-premium tbody tr:hover {
          background: #f8fafc;
        }
        
        .table-all-products-premium tbody td {
          padding: 1rem;
          vertical-align: middle;
          border-bottom: 1px solid #f1f5f9;
          font-size: 13.5px;
          color: #334155;
        }
        
        .product-img-all {
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }
        
        .status-badge-all-products {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.5px;
          display: inline-block;
          text-transform: uppercase;
        }
        
        .price-all {
          color: #059669;
          font-weight: 700;
          font-size: 1.05rem;
        }
        
        .scroll-container-all-products::-webkit-scrollbar {
          width: 6px;
        }
        
        .scroll-container-all-products::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 3px;
        }
        
        .scroll-container-all-products::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>

      <div className="card premium-all-products-card ms-2 me-2 mb-5 shadow-lg" style={{ height: "45rem" }}>
        <div className="card-header premium-all-products-header text-center">
          <h2 className="heading-font text-white m-0">All Products</h2>
          <p className="text-white-50 m-0 mt-1" style={{ fontSize: '0.95rem' }}>
            Browse all available products ({allProducts.length} {allProducts.length === 1 ? 'product' : 'products'})
          </p>
        </div>
        
        <div className="card-body scroll-container-all-products" style={{ overflowY: "auto" }}>
          {allProducts.length === 0 ? (
            <div className="empty-state-all-products">
              <div className="empty-state-icon-all-products">🏪</div>
              <h4 className="heading-font">No Products Available</h4>
              <p>Products will appear here once they are added to the system</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-all-products-premium table-hover">
                <thead>
                  <tr>
                    <th scope="col">Product</th>
                    <th scope="col">Name</th>
                    <th scope="col">Description</th>
                    <th scope="col">Category</th>
                    <th scope="col">Quantity</th>
                    <th scope="col">Asking Price</th>
                    <th scope="col">Seller</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {allProducts.map((product) => {
                    return (
                      <tr key={product.id}>
                        <td>
                          <img
                            src={
                              "http://localhost:9090/api/product/" +
                              product.image1
                            }
                            className="img-fluid product-img-all"
                            alt="product_pic"
                            style={{
                              maxWidth: "90px",
                            }}
                          />
                        </td>
                        <td>
                          <span className="product-name-all">{product.name}</span>
                        </td>
                        <td>
                          <span className="product-description-all">{product.description}</span>
                        </td>
                        <td>
                          <span className="category-name-all">{product.category.name}</span>
                        </td>
                        <td>
                          <span className="quantity-all">{product.quantity}</span>
                        </td>
                        <td>
                          <span className="price-all">₹{product.price}</span>
                        </td>
                        <td>
                          <span className="seller-name-all">{product.seller.firstName}</span>
                        </td>
                        <td>
                          <span className={`status-badge-all-products ${getStatusColor(product.status)} text-white`}>
                            {product.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ViewAllProducts;