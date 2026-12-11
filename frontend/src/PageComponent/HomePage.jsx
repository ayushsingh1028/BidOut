import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import ProductCard from "../ProductComponent/ProductCard";
import Carousel from "./Carousel";
import Footer from "../NavbarComponent/Footer";
import UpcomingAuctions from "./UpcomingAuctions";
import CategoryNavbar from "./CategoryNavbar";
import ClearanceAuctions from "./ClearanceAuctions";

const HomePage = () => {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [tempSearchText, setTempSearchText] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        let response;

        if (categoryId == null && searchText === "") {
          // Fetch all products
          response = await axios.get(
            `http://localhost:9090/api/product/fetch/all?status=Available`
          );
        } else if (searchText) {
          // Fetch products by name
          response = await axios.get(
            `http://localhost:9090/api/product/search?productName=${searchText}`
          );
        } else {
          // Fetch products by category
          response = await axios.get(
            `http://localhost:9090/api/product/fetch/category-wise?categoryId=${categoryId}`
          );
        }
        if (response.data) {
          setProducts(response.data.products);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [categoryId, searchText]);

  const searchProducts = (e) => {
    e.preventDefault();
    setSearchText(tempSearchText);
  };

  return (
    <div id="home-top" className="container-fluid p-0 mb-2">
      <CategoryNavbar />
      {!searchText && <Carousel />}

      <div className="container py-4">
        <div className="d-flex aligns-items-center justify-content-center mt-3">
          <form className="row g-3 w-100 justify-content-center">
            <div className="col-auto">
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0">
                  <i className="fas fa-search text-muted"></i>
                </span>
                <input
                  type="text"
                  className="form-control border-start-0 ps-0 search-input-premium"
                  placeholder="What are you looking for?"
                  onChange={(e) => setTempSearchText(e.target.value)}
                  style={{ width: "350px", height: "50px" }}
                  value={tempSearchText}
                  required
                />
                <style>{`
                  .search-input-premium:focus {
                    outline: none !important;
                    box-shadow: none !important;
                    border-color: #dee2e6 !important; /* Keep it subtle or use a slightly darker gray */
                  }
                  .input-group:focus-within {
                    box-shadow: 0 4px 12px rgba(0,0,0,0.05);
                    border-radius: 8px;
                    transition: all 0.3s ease;
                  }
                `}</style>
              </div>
            </div>
            <div className="col-auto">
              <button
                type="submit"
                className="btn btn-dark px-5"
                style={{ height: "50px", fontWeight: "600" }}
                onClick={searchProducts}
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </div>

      {!searchText && <UpcomingAuctions />}

      <div id="live-auctions-section" className="container mt-5 mb-5 pb-5">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&display=swap');
          
          .active-heading-font {
            font-family: 'Playfair Display', serif;
            letter-spacing: -0.5px;
          }

          .active-section-accent {
              width: 60px;
              height: 4px;
              background: #2c3e50;
              border-radius: 2px;
              margin-top: 10px;
          }
        `}</style>
        <div className="d-flex justify-content-between align-items-end mb-5 px-2">
            <div>
               <span className={`badge ${searchText ? 'bg-primary' : 'bg-success'} px-3 py-1 mb-2 rounded-pill shadow-sm`} style={{ letterSpacing: "1px", fontWeight: "600", fontSize: "0.7rem" }}>
                 {searchText ? 'RESULTS FOUND' : 'LIVE NOW'}
               </span>
               <h3 className="active-heading-font display-5 fw-bold mb-0">
                 {searchText ? `Search: "${searchText}"` : 'Active Bidding'}
               </h3>
               <div className="active-section-accent"></div>
               <p className="text-muted mt-2 mb-0">
                 {searchText ? `Showing results for your search query` : 'Products currently available for immediate bidding'}
               </p>
            </div>
            {searchText ? (
               <button 
                 className="btn btn-outline-danger btn-sm rounded-pill px-4 fw-bold"
                 onClick={() => { setSearchText(""); setTempSearchText(""); }}
               >
                 Clear Search <i className="fas fa-times ms-1"></i>
               </button>
            ) : (
               <div className="view-all-btn" style={{ cursor: "pointer" }}>
                  <span className="text-dark fw-bold border-bottom border-2 border-dark pb-1 text-uppercase" style={{ fontSize: "0.85rem", letterSpacing: "1px" }}>
                      View All Products <i className="fas fa-arrow-right ms-2"></i>
                  </span>
               </div>
            )}
        </div>
        <div className="row row-cols-1 row-cols-md-3 g-4 px-2">
          {products.map((product) => {
            return <ProductCard item={product} key={product.id} />;
          })}
        </div>
      </div>

      {!searchText && <ClearanceAuctions />}
      
      <hr />
      <Footer />
    </div>
  );
};

export default HomePage;
