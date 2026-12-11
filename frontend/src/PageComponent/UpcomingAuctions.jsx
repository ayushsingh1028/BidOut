import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import upcomingWatch from "../images/upcoming_watch.png";
import upcomingElectronics from "../images/upcoming_electronics.png";
import upcomingArt from "../images/upcoming_art.png";
import upcomingFurniture from "../images/upcoming_furniture.png";
import upcomingCollectibles from "../images/upcoming_collectibles.png";
import upcomingGaming from "../images/upcoming_gaming.png";

const AuctionTimer = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = new Date(targetDate) - new Date();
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
  }, [targetDate]);

  return (
    <div className="d-flex gap-2">
      <div className="timer-unit">
        <span className="timer-val">{timeLeft.days}</span>
        <span className="timer-label">D</span>
      </div>
      <div className="timer-unit">
        <span className="timer-val">{timeLeft.hours.toString().padStart(2, '0')}</span>
        <span className="timer-label">H</span>
      </div>
      <div className="timer-unit">
        <span className="timer-val">{timeLeft.minutes.toString().padStart(2, '0')}</span>
        <span className="timer-label">M</span>
      </div>
      <div className="timer-unit">
        <span className="timer-val text-warning">{timeLeft.seconds.toString().padStart(2, '0')}</span>
        <span className="timer-label">S</span>
      </div>
      <style jsx>{`
        .timer-unit {
          background: rgba(0,0,0,0.7);
          backdrop-filter: blur(4px);
          padding: 4px 8px;
          border-radius: 6px;
          display: flex;
          flex-direction: column;
          align-items: center;
          min-width: 35px;
        }
        .timer-val {
          color: white;
          font-weight: 800;
          font-size: 0.85rem;
          line-height: 1;
        }
        .timer-label {
          color: rgba(255,255,255,0.6);
          font-size: 0.6rem;
          font-weight: 700;
          text-transform: uppercase;
        }
      `}</style>
    </div>
  );
};

const UpcomingAuctions = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [upcomingAuctions, setUpcomingAuctions] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const dummyAuctions = [
    { id: "d1", name: "Vintage Rolex Submariner", category: "Watches", startDate: "2026-12-18 10:00 AM", targetDate: "2026-12-18T10:00:00", price: "120000", image1: "demo", customImage: upcomingWatch, status: "Upcoming", isDummy: true },
    { id: "d2", name: "Smart Home Tech Bundle", category: "Electronics", startDate: "2026-12-23 02:30 PM", targetDate: "2026-12-23T14:30:00", price: "45000", image1: "demo", customImage: upcomingElectronics, status: "Upcoming", isDummy: true },
    { id: "d3", name: "Modern Art - Abstract Blue", category: "Art", startDate: "2027-01-04 11:00 AM", targetDate: "2027-01-04T11:00:00", price: "75000", image1: "demo", customImage: upcomingArt, status: "Upcoming", isDummy: true },
    { id: "d4", name: "Leather Executive Desk", category: "Furniture", startDate: "2026-12-29 09:00 AM", targetDate: "2026-12-29T09:00:00", price: "25000", image1: "demo", customImage: upcomingFurniture, status: "Upcoming", isDummy: true },
    { id: "d5", name: "Rare 1950s Comic Collection", category: "Collectibles", startDate: "2027-01-12 05:00 PM", targetDate: "2027-01-12T17:00:00", price: "15000", image1: "demo", customImage: upcomingCollectibles, status: "Upcoming", isDummy: true },
    { id: "d6", name: "High-End Gaming PC Setup", category: "Electronics", startDate: "2027-01-24 08:00 PM", targetDate: "2027-01-24T20:00:00", price: "180000", image1: "demo", customImage: upcomingGaming, status: "Upcoming", isDummy: true },
  ];

  const getCategoryName = (auction) => typeof auction.category === 'object' ? auction.category.name : auction.category;

  const categories = ["All", ...new Set([...dummyAuctions, ...upcomingAuctions].map(a => getCategoryName(a)))];

  useEffect(() => {
    const fetchUpcoming = async () => {
      try {
        const response = await fetch("http://localhost:9090/api/product/fetch/all?status=Upcoming");
        const data = await response.json();
        if (data && data.products) {
          setUpcomingAuctions(data.products);
        }
      } catch (error) {
        console.error("Error fetching upcoming auctions", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUpcoming();
  }, []);

  const allAuctions = [...upcomingAuctions, ...dummyAuctions];
  const filteredAuctions = selectedCategory === "All" 
    ? allAuctions 
    : allAuctions.filter(item => getCategoryName(item) === selectedCategory);

  return (
    <div className="upcoming-auctions-section py-5">
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&display=swap');
        
        .heading-font {
          font-family: 'Playfair Display', serif;
          letter-spacing: -1px;
        }

        .premium-header-container {
            position: relative;
            padding-bottom: 10px;
        }

        .accent-line {
            width: 80px;
            height: 4px;
            background: linear-gradient(90deg, #2c3e50, #3498db);
            border-radius: 2px;
            margin-top: 15px;
            transition: width 0.3s ease;
        }

        .upcoming-auctions-section:hover .accent-line {
            width: 120px;
        }

        .scale-up {
            transform: scale(1.05);
            box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important;
        }

        .max-w-500 {
            max-width: 500px;
        }

        .category-filter-row .btn {
            transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .category-filter-row .btn:hover:not(.btn-dark) {
            background-color: #f8f9fa;
            border-color: #2c3e50;
            color: #2c3e50 !important;
        }

        .upcoming-auctions-section {
          background-color: #fdfdfd;
        }
      `}</style>

      <div className="container">
        <div className="mb-4">
          <div className="premium-header-container text-center text-md-start">
            <span className="badge bg-primary px-3 py-1 mb-2 rounded-pill shadow-sm" style={{ letterSpacing: "1px", fontWeight: "700", fontSize: "0.65rem" }}>EXCITING DEALS</span>
            <h2 className="display-6 fw-bold text-dark mb-0 heading-font" style={{ fontSize: "2.8rem" }}>
                Upcoming <span className="text-primary">Auctions</span>
            </h2>
            <div className="accent-line mx-auto mx-md-0"></div>
            <p className="text-muted mt-2 fs-6 opacity-75 max-w-500">
                Curated premium items arriving soon to the bidding floor.
            </p>
          </div>
        </div>

        <div className="category-filter-row mb-4">
          <div className="d-flex flex-wrap justify-content-center justify-content-md-start gap-3">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                className={`btn rounded-pill px-4 py-2 shadow-sm transition-all fw-bold ${selectedCategory === cat ? "btn-dark scale-up" : "btn-outline-secondary bg-white text-muted border-light-subtle"}`}
                onClick={() => setSelectedCategory(cat)}
                style={{ fontSize: "0.9rem", minWidth: "100px" }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="row g-4">
          {filteredAuctions.length > 0 ? (
            filteredAuctions.map((auction) => (
              <div key={auction.id} className="col-lg-4 col-md-6">
                <div 
                  className="card h-100 border-0 shadow-sm auction-card overflow-hidden" 
                  style={{ cursor: "pointer" }}
                  onClick={() => auction.isDummy ? navigate(`/upcoming-auction/${auction.id}`) : navigate(`/product/${auction.id}/category/${auction.category.id}`)}
                >
                  <div className="position-relative overflow-hidden">
                    <img 
                      src={auction.isDummy ? auction.customImage : `http://localhost:9090/api/product/${auction.image1}`} 
                      className="card-img-top auction-img" 
                      alt={auction.name} 
                    />
                    <div className="auction-overlay d-flex flex-column justify-content-end p-3">
                       <div className="d-flex justify-content-between align-items-center">
                          <AuctionTimer targetDate={auction.isDummy ? auction.targetDate : Number(auction.startDate)} />
                       </div>
                    </div>
                    <div className="category-tag bg-white shadow-sm px-3 py-1 rounded-end text-dark fw-bold">
                       {getCategoryName(auction)}
                    </div>
                  </div>
                  <div className="card-body p-4">
                    <h5 className="card-title fw-bold mb-3">{auction.name}</h5>
                    <div className="auction-info-grid mb-4">
                      <div className="info-item">
                        <i className="far fa-calendar-alt text-primary me-2"></i>
                        <span>Starts: {auction.isDummy ? auction.startDate : new Date(Number(auction.startDate)).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</span>
                      </div>
                      <div className="info-item mt-2">
                        <i className="fas fa-money-bill-wave text-success me-2"></i>
                        <span>Base Price: <strong className="text-dark">₹{auction.price}</strong></span>
                      </div>
                    </div>
                    <button className="btn btn-dark w-100 py-2 rounded-3 fw-bold">
                       VIEW DETAILS
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center py-5">
              <h4 className="text-muted">No upcoming auctions in this category yet.</h4>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .upcoming-auctions-section {
          background-color: #fdfdfd;
        }

        .auction-card {
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          border-radius: 1.25rem;
        }

        .auction-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.1) !important;
        }

        .auction-img {
          height: 240px;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        .auction-card:hover .auction-img {
          transform: scale(1.1);
        }

        .auction-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.6), transparent);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .auction-card:hover .auction-overlay {
          opacity: 1;
        }

        .category-tag {
          position: absolute;
          top: 1.5rem;
          left: 0;
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          z-index: 10;
        }

        .info-item {
          font-size: 0.9rem;
          color: #555;
        }

        .transition-all {
          transition: all 0.3s ease;
        }

        @media (max-width: 768px) {
          .category-filter {
            margin-top: 1rem;
            width: 100%;
            display: flex;
            overflow-x: auto;
            padding-bottom: 0.5rem;
          }
          
          .display-5 {
            font-size: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default UpcomingAuctions;
