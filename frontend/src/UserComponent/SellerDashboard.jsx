import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const SellerDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalProducts: 0,
    liveAuctions: 0,
    clearanceAuctions: 0,
    pendingClearance: 0,
    soldProducts: 0,
    unsoldProducts: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);

  const seller = JSON.parse(sessionStorage.getItem("active-seller")) || 
                 JSON.parse(sessionStorage.getItem("active-customer"));

  useEffect(() => {
    if (!seller) {
      navigate("/user/login");
      return;
    }

    const fetchAnalytics = async () => {
      try {
        console.log("Seller Info from Session:", seller);
        const response = await axios.get(
          `http://localhost:9090/api/product/seller/dashboard/analytics?sellerId=${seller.id}`
        );
        console.log("Analytics Response:", response.data);
        if (response.data && response.data.success) {
          setStats(response.data);
        }
      } catch (error) {
        console.error("Error fetching analytics", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, [seller?.id]);

  const StatCard = ({ title, value, icon, color, subText }) => (
    <div className="col-md-4 col-lg-3 mb-4">
      <div className="card border-0 shadow-lg analytics-card">
        <div className="card-body p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
             <div className={`stat-icon bg-${color} text-white shadow-sm d-flex align-items-center justify-content-center`}>
                <i className={`fas ${icon}`}></i>
             </div>
             {subText && <span className="text-muted small fw-600 border px-2 rounded-pill bg-light">{subText}</span>}
          </div>
          <h6 className="text-secondary text-uppercase mb-2 font-weight-bold" style={{ letterSpacing: '1px', fontSize: '0.7rem' }}>{title}</h6>
          <h3 className="fw-bold mb-0 text-dark">
            {title.toLowerCase().includes('revenue') ? `₹${(parseFloat(value) || 0).toLocaleString('en-IN')}` : (value || 0)}
          </h3>
        </div>
      </div>
    </div>
  );

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center" style={{ height: '80vh' }}>
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );

  return (
    <div className="container-fluid px-4 py-5 min-vh-100" style={{ backgroundColor: '#f4f7f9' }}>
      {/* Universal professional font and icons */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css" />
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      
      <div className="max-width-container mx-auto" style={{ maxWidth: '1440px' }}>
        
        {/* Elite Header */}
        <div className="row mb-5 justify-content-between align-items-center">
           <div className="col-md-8">
              <h1 className="fw-bold text-dark display-5" style={{ fontFamily: "'Playfair Display', serif" }}>
                Executive <span style={{ color: '#2c3e50', borderBottom: '5px solid #3498db' }}>Dashboard</span>
              </h1>
              <p className="text-muted mt-2 mb-0 fw-500">Real-time marketplace intelligence and operational control hub.</p>
           </div>
           <div className="col-md-4 text-md-end mt-4">
              <Link to="/product/add" className="btn btn-primary px-5 py-3 rounded-4 shadow-lg fw-bold border-0" style={{ backgroundColor: '#2c3e50', letterSpacing: '0.5px' }}>
                <i className="fas fa-plus-circle me-2 mr-2"></i>CREATE LISTING
              </Link>
           </div>
        </div>

        {/* Core KPIs */}
        <div className="row mb-5">
           <StatCard title="Total Revenue" value={stats.totalRevenue} icon="fa-wallet" color="success" subText="Gross Sales" />
           <StatCard title="Items Sold" value={stats.soldProducts} icon="fa-shopping-cart" color="primary" subText={`${(((stats.soldProducts || 0)/(stats.totalProducts || 1))*100).toFixed(1)}% Conversion`} />
           <StatCard title="Inventory Depth" value={stats.totalProducts} icon="fa-boxes" color="info" subText="Total SKUs" />
           <StatCard title="Transaction Avg." value={Math.round((stats.totalRevenue || 0)/(stats.soldProducts || 1))} icon="fa-chart-line" color="warning" />
        </div>

        {/* Analytics Hub */}
        <div className="row g-4 mb-4">
           {/* Primary Analytics */}
           <div className="col-lg-8">
              <div className="card border-0 shadow-sm p-5 h-100" style={{ borderRadius: '28px' }}>
                 <div className="d-flex justify-content-between align-items-center mb-5">
                    <div>
                        <h4 className="fw-bold m-0 text-dark">Auction Stream Intelligence</h4>
                        <small className="text-muted">Analyzing live market dynamics</small>
                    </div>
                    <button className="btn btn-dark btn-sm rounded-3 px-3" onClick={() => window.location.reload()}>
                        <i className="fas fa-sync-alt me-2 mr-2"></i>Sync
                    </button>
                 </div>
                 
                 <div className="row g-4 text-center mb-5">
                    <div className="col-md-4">
                       <div className="p-4 bg-light rounded-4 border-bottom border-4 border-primary transition-hover shadow-sm">
                          <h2 className="fw-bold mb-1 text-primary">{stats.liveAuctions || 0}</h2>
                          <span className="text-secondary small text-uppercase fw-bold ls-1">Live Bidding</span>
                       </div>
                    </div>
                    <div className="col-md-4">
                       <div className="p-4 bg-light rounded-4 border-bottom border-4 border-info transition-hover shadow-sm">
                          <h2 className="fw-bold mb-1 text-info">{stats.clearanceAuctions || 0}</h2>
                          <span className="text-secondary small text-uppercase fw-bold ls-1">Clearance Tier</span>
                       </div>
                    </div>
                    <div className="col-md-4">
                       <div className="p-4 bg-light rounded-4 border-bottom border-4 border-danger transition-hover shadow-sm">
                          <h2 className="fw-bold mb-1 text-danger">{stats.pendingClearance || 0}</h2>
                          <span className="text-secondary small text-uppercase fw-bold ls-1">Action Alerts</span>
                       </div>
                    </div>
                 </div>

                 <div className="mt-4">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                       <h6 className="fw-bold text-dark mb-0">Marketplace Portfolio Health</h6>
                       <span className="badge bg-soft-primary text-primary px-3 rounded-pill py-2 border">{stats.totalProducts || 0} Active Assets</span>
                    </div>
                    <div className="progress w-100 shadow-sm" style={{ height: '42px', borderRadius: '14px', background: '#edf2f7' }}>
                       <div className="progress-bar bg-success d-flex align-items-center justify-content-center fw-bold" style={{ width: `${((stats.soldProducts || 0)/(stats.totalProducts || 1))*100}%` }}>SOLD</div>
                       <div className="progress-bar bg-primary d-flex align-items-center justify-content-center fw-bold" style={{ width: `${((stats.liveAuctions || 0)/(stats.totalProducts || 1))*100}%` }}>LIVE</div>
                       <div className="progress-bar bg-info d-flex align-items-center justify-content-center fw-bold" style={{ width: `${((stats.clearanceAuctions || 0)/(stats.totalProducts || 1))*100}%` }}>CLEARANCE</div>
                       <div className="progress-bar bg-warning d-flex align-items-center justify-content-center fw-bold text-dark" style={{ width: `${((stats.unsoldProducts || 0)/(stats.totalProducts || 1))*100}%` }}>UNSOLD</div>
                    </div>
                    <div className="d-flex flex-wrap gap-4 mt-4 justify-content-center">
                        <small className="text-muted d-flex align-items-center"><i className="fas fa-circle text-success me-2 mr-1" style={{ fontSize: '10px' }}></i> Sold Deals</small>
                        <small className="text-muted d-flex align-items-center"><i className="fas fa-circle text-primary me-2 mr-1" style={{ fontSize: '10px' }}></i> Active Bids</small>
                        <small className="text-muted d-flex align-items-center"><i className="fas fa-circle text-info me-2 mr-1" style={{ fontSize: '10px' }}></i> 50% OFF</small>
                        <small className="text-muted d-flex align-items-center"><i className="fas fa-circle text-warning me-2 mr-1" style={{ fontSize: '10px' }}></i> Inactive SKUs</small>
                    </div>
                 </div>
              </div>
           </div>

           {/* Operational Console */}
           <div className="col-lg-4">
              <div className="card border-0 shadow sidebar-glass h-100 overflow-hidden">
                 <div className="card-body p-4 d-flex flex-column">
                    <h5 className="fw-bold text-white mb-5 mt-2" style={{ letterSpacing: '1px' }}>Operations Control</h5>
                    <div className="d-grid gap-3 mb-5">
                       <Link to="/seller/product/all" className="console-link">
                          <div className="icon-wrap bg-primary shadow"><i className="fas fa-th-large"></i></div>
                          <div className="ms-3">
                             <div className="fw-bold">Inventory Flow</div>
                             <div className="text-light opacity-50 small">Manage Stock & Pricing</div>
                          </div>
                          <i className="fas fa-arrow-right ms-auto opacity-25"></i>
                       </Link>
                       <Link to="/seller/order/all" className="console-link">
                          <div className="icon-wrap bg-success shadow"><i className="fas fa-receipt"></i></div>
                          <div className="ms-3">
                             <div className="fw-bold">Order Fulfilment</div>
                             <div className="text-light opacity-50 small">Track Sales & Logistics</div>
                          </div>
                          <i className="fas fa-arrow-right ms-auto opacity-25"></i>
                       </Link>
                       <Link to="/customer/profile" className="console-link">
                          <div className="icon-wrap bg-warning shadow"><i className="fas fa-user-cog"></i></div>
                          <div className="ms-3">
                             <div className="fw-bold">Merchant Identity</div>
                             <div className="text-light opacity-50 small">Profile & Security Sync</div>
                          </div>
                          <i className="fas fa-arrow-right ms-auto opacity-25"></i>
                       </Link>
                    </div>
                    
                    <div className="mt-auto">
                       <div className="p-4 bg-white bg-opacity-10 rounded-5 border border-white border-opacity-10 shadow-inner">
                          <div className="pulse-spot shadow">
                             <i className="fas fa-gem text-white"></i>
                          </div>
                          <h6 className="text-white fw-bold mb-2">Merchant Advisory</h6>
                          <p className="small text-white opacity-75 mb-0 px-1">Optimization complete: Your clearance conversions are 20% higher than average.</p>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>

      </div>
      <style>{`
          body { font-family: 'Inter', sans-serif; background: #f4f7f9; }
          .ls-1 { letter-spacing: 1.5px; }
          .rounded-4 { border-radius: 20px !important; }
          .rounded-5 { border-radius: 28px !important; }
          .analytics-card { border-radius: 24px; transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); background: #fff; }
          .analytics-card:hover { transform: translateY(-10px); box-shadow: 0 30px 60px rgba(0,0,0,0.12) !important; }
          .stat-icon { width: 56px; height: 56px; border-radius: 16px; font-size: 1.5rem; }
          .sidebar-glass { background: #2c3e50; border-radius: 32px; position: relative; }
          .console-link { text-decoration: none; color: #fff; background: rgba(255,255,255,0.04); padding: 16px; border-radius: 18px; display: flex; align-items: center; transition: all 0.3s; border: 1px solid rgba(255,255,255,0.05); }
          .console-link:hover { background: rgba(255,255,255,0.12); transform: translateX(10px); color: #3498db; }
          .icon-wrap { width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1rem; }
          .transition-hover:hover { transform: scale(1.03); cursor: default; }
          .pulse-spot { width: 42px; height: 42px; background: #3498db; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 15px; animation: anchor-pulse 2s infinite; }
          @keyframes anchor-pulse {
              0% { box-shadow: 0 0 0 0 rgba(52, 152, 219, 0.7); }
              70% { box-shadow: 0 0 0 15px rgba(52, 152, 219, 0); }
              100% { box-shadow: 0 0 0 0 rgba(52, 152, 219, 0); }
          }
          .bg-success { background: #059669 !important; }
          .bg-primary { background: #2c3e50 !important; }
          .bg-info { background: #2563eb !important; }
          .bg-warning { background: #d97706 !important; }
          .bg-soft-primary { background: #ebf8ff; }
          .fw-500 { font-weight: 500; }
      `}</style>
    </div>
  );
};

export default SellerDashboard;
