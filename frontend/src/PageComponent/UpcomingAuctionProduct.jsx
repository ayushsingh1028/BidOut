import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import upcomingWatch from "../images/upcoming_watch.png";
import upcomingElectronics from "../images/upcoming_electronics.png";
import upcomingArt from "../images/upcoming_art.png";
import upcomingFurniture from "../images/upcoming_furniture.png";
import upcomingCollectibles from "../images/upcoming_collectibles.png";
import upcomingGaming from "../images/upcoming_gaming.png";
import Footer from "../NavbarComponent/Footer";

const UpcomingAuctionProduct = () => {
  const { auctionId } = useParams();
  const navigate = useNavigate();

  const dummyAuctions = [
    {
      id: "d1",
      name: "Vintage Rolex Submariner",
      category: "Watches",
      startDate: "2026-12-18 10:00 AM",
      basePrice: "₹1,20,000",
      description: "A rare 1970s vintage Rolex Submariner in excellent condition. Features the original oyster bracelet and sapphire glass. True collector's piece.",
      seller: { firstName: "Royal Watch Co", emailId: "contact@royalwatches.com" },
      image: upcomingWatch,
      status: "Upcoming",
    },
    {
      id: "d2",
      name: "Smart Home Tech Bundle",
      category: "Electronics",
      startDate: "2026-12-23 02:30 PM",
      basePrice: "₹45,000",
      description: "Complete smart home automation kit including next-gen voice assistants, smart lighting, and security hubs.",
      seller: { firstName: "TechHaven", emailId: "sales@techhaven.in" },
      image: upcomingElectronics,
      status: "Upcoming",
    },
    {
      id: "d3",
      name: "Modern Art - Abstract Blue",
      category: "Art",
      startDate: "2027-01-04 11:00 AM",
      basePrice: "₹75,000",
      description: "Large hand-painted abstract canvas using premium oil paints. Signed by the artist. Perfect for modern living rooms.",
      seller: { firstName: "Artisans Gallery", emailId: "gallery@art.org" },
      image: upcomingArt,
      status: "Upcoming",
    },
    {
      id: "d4",
      name: "Leather Executive Desk",
      category: "Furniture",
      startDate: "2026-12-29 09:00 AM",
      basePrice: "₹25,000",
      description: "Premium leather-topped solid wood executive desk. Antique finish with modern ergonomics.",
      seller: { firstName: "Heritage Furniture", emailId: "info@heritage.com" },
      image: upcomingFurniture,
      status: "Upcoming",
    },
    {
      id: "d5",
      name: "Rare 1950s Comic Collection",
      category: "Collectibles",
      startDate: "2027-01-12 05:00 PM",
      basePrice: "₹15,000",
      description: "Mint condition collection of Golden Age comics. Highly sought after by collectors worldwide.",
      seller: { firstName: "Comic Vault", emailId: "vault@comics.com" },
      image: upcomingCollectibles,
      status: "Upcoming",
    },
    {
      id: "d6",
      name: "High-End Gaming PC Setup",
      category: "Electronics",
      startDate: "2027-01-24 08:00 PM",
      basePrice: "₹1,80,000",
      description: "Ultimate gaming rig featuring RTX 4090, 64GB DDR5, and custom liquid cooling loop.",
      seller: { firstName: "RigBuilders", emailId: "build@rigs.com" },
      image: upcomingGaming,
      status: "Upcoming",
    },
  ];

  const auction = dummyAuctions.find((a) => a.id === auctionId);
  const otherAuctions = dummyAuctions.filter((a) => a.id !== auctionId).slice(0, 4);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [auctionId]);

  if (!auction) return <div className="p-5 text-center">Auction not found</div>;

  return (
    <div className="container-fluid mb-5">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&display=swap');
        
        .heading-font { font-family: 'Playfair Display', serif; }
        .premium-product-card {
          background: #ffffff;
          border: none;
          border-radius: 1.5rem;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          overflow: hidden;
        }
        .premium-product-header {
          background: linear-gradient(135deg, #1c2833 0%, #2c3e50 100%);
          border-radius: 1.25rem;
          padding: 1.5rem;
          margin: 1rem;
        }
        .info-section {
          background: #f8f9fa;
          padding: 1.5rem;
          border-radius: 1rem;
          margin: 1rem;
        }
        .info-label { color: #2c3e50; font-weight: 700; font-size: 1.25rem; margin-bottom: 0.75rem; }
        .info-value { color: #495057; font-size: 1.1rem; }
        .price-highlight {
          background: #27ae60;
          color: white;
          padding: 1rem 2rem;
          border-radius: 1rem;
          font-size: 1.5rem;
          font-weight: 700;
        }
        .bid-disabled-box {
          background: #fdf2f2;
          border: 2px dashed #e74c3c;
          padding: 2rem;
          border-radius: 1rem;
          text-align: center;
        }
        .upcoming-badge {
          background: #f39c12;
          color: white;
          padding: 0.5rem 1.5rem;
          border-radius: 2rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .other-auctions {
            cursor: pointer;
            transition: transform 0.3s ease;
        }
        .other-auctions:hover {
            transform: translateY(-5px);
        }
      `}</style>

      <div className="row mt-4">
        {/* Left column: Image */}
        <div className="col-lg-5 ps-lg-4">
            <div className="card premium-product-card p-3 shadow-lg">
                <img src={auction.image} className="img-fluid rounded-4 shadow-sm" alt={auction.name} style={{ width: '100%', height: '500px', objectFit: 'cover' }} />
            </div>
        </div>

        {/* Right column: Details */}
        <div className="col-lg-7 pe-lg-4">
          <div className="card premium-product-card shadow-lg h-100 pb-4">
            <div className="premium-product-header text-center shadow">
              <span className="upcoming-badge mb-3 d-inline-block">Upcoming Auction</span>
              <h2 className="heading-font text-white m-0 d-block">{auction.name}</h2>
            </div>

            <div className="info-section">
              <h3 className="info-label heading-font">Auction Starts On</h3>
              <div className="d-flex align-items-center">
                  <i className="far fa-calendar-alt fa-2x text-primary me-3"></i>
                  <h4 className="m-0 text-dark fw-bold">{auction.startDate}</h4>
              </div>
            </div>

            <div className="info-section">
              <h3 className="info-label heading-font">Description</h3>
              <p className="info-value mb-0">{auction.description}</p>
            </div>

            <div className="row px-3">
                <div className="col-md-6 mb-3">
                    <div className="info-section m-0 h-100">
                        <h4 className="info-label">Category</h4>
                        <span className="badge bg-secondary px-3 py-2 fs-6">{auction.category}</span>
                    </div>
                </div>
                <div className="col-md-6 mb-3">
                    <div className="info-section m-0 h-100">
                        <h4 className="info-label">Seller</h4>
                        <span className="text-dark fw-bold">{auction.seller.firstName}</span>
                        <br /><small className="text-muted">{auction.seller.emailId}</small>
                    </div>
                </div>
            </div>

            <div className="card-footer border-0 bg-transparent pt-4">
               <div className="d-flex justify-content-center align-items-center gap-4 mb-4">
                  <div className="price-highlight shadow">
                     {auction.basePrice}
                     <div style={{ fontSize: '0.75rem', opacity: 0.9 }}>Base Price</div>
                  </div>
               </div>

               <div className="mx-3">
                  <div className="bid-disabled-box">
                      <h4 className="text-danger fw-bold mb-2">Bidding is not yet open!</h4>
                      <p className="text-muted mb-3">This product is part of an upcoming auction. Bidding will start on the scheduled date and time.</p>
                      <button className="btn btn-outline-dark px-4 py-2 rounded-pill fw-bold">
                          <i className="far fa-bell me-2"></i> Remind Me
                      </button>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Other Upcoming Auctions Section */}
      <div className="container mt-5 pt-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="heading-font fw-bold text-dark">Other Upcoming Auctions</h2>
            <button className="btn btn-link text-dark fw-bold text-decoration-none" onClick={() => navigate('/upcoming-auctions')}>
                View All <i className="fas fa-arrow-right ms-1"></i>
            </button>
        </div>
        <div className="row g-4">
            {otherAuctions.map((item) => (
                <div key={item.id} className="col-lg-3 col-md-6 other-auctions" onClick={() => navigate(`/upcoming-auction/${item.id}`)}>
                    <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                        <img src={item.image} className="card-img-top" alt={item.name} style={{ height: '180px', objectFit: 'cover' }} />
                        <div className="card-body">
                            <h6 className="fw-bold mb-2 text-truncate">{item.name}</h6>
                            <div className="d-flex justify-content-between align-items-center">
                                <small className="text-primary fw-bold">{item.basePrice}</small>
                                <span className="badge bg-light text-dark border">{item.category}</span>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default UpcomingAuctionProduct;
