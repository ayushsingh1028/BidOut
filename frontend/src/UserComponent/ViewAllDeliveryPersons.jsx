import { useState, useEffect } from "react";
import axios from "axios";
import React from "react";

const ViewAllDeliveryPersons = () => {
  const [allDelivery, setAllDelivery] = useState([]);
  const admin_jwtToken = sessionStorage.getItem("admin-jwtToken");

  useEffect(() => {
    const getAllUsers = async () => {
      const allUsers = await retrieveAllUser();
      if (allUsers) {
        setAllDelivery(allUsers.users);
      }
    };

    getAllUsers();
  }, []);

  const retrieveAllUser = async () => {
    const response = await axios.get(
      "http://localhost:9090/api/user/fetch/role-wise?role=Delivery",
      {
        headers: {
          Authorization: "Bearer " + admin_jwtToken,
        },
      }
    );
    console.log(response.data);
    return response.data;
  };

  return (
    <div className="mt-3" style={{ fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;600;700&display=swap');
        
        .heading-font {
          font-family: 'Playfair Display', serif !important;
          font-weight: 700 !important;
        }
        
        .premium-card {
           background: white;
           border: none;
           box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
           border-radius: 12px !important;
           overflow: hidden;
        }
        
        .premium-header {
          background: linear-gradient(135deg, #2c3e50 0%, #4b6584 100%);
          padding: 2rem;
          border-bottom: none;
        }
        
        .table-premium {
          border-collapse: separate;
          border-spacing: 0;
          font-family: 'Inter', sans-serif;
        }
        
        .table-premium thead th {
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
        
        .table-premium tbody tr {
          transition: all 0.2s ease;
        }
        
        .table-premium tbody tr:hover {
          background: #f8fafc;
        }
        
        .table-premium tbody td {
          padding: 1rem;
          vertical-align: middle;
          border-bottom: 1px solid #f1f5f9;
          font-size: 13.5px;
          color: #334155;
        }
        
        .delivery-name { font-weight: 600; color: #1e293b; }
        .delivery-phone { color: #059669; font-weight: 600; font-family: monospace; }
        .seller-badge { background: #eff6ff; color: #1d4ed8; padding: 4px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; }

        .scroll-container::-webkit-scrollbar {
          width: 6px;
        }
        
        .scroll-container::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 3px;
        }
      `}</style>

      <div className="card premium-card ms-2 me-2 mb-5" style={{ height: "45rem" }}>
        <div className="card-header premium-header text-center">
          <h2 className="heading-font text-white m-0">Delivery Fleet</h2>
          <p className="text-white-50 m-0 mt-1" style={{ fontSize: '0.9rem', fontWeight: 500 }}>
            Management console for platform logistics and fulfillment personnel
          </p>
        </div>
        
        <div className="card-body scroll-container" style={{ overflowY: "auto", padding: 0 }}>
          {allDelivery.length === 0 ? (
            <div style={{ padding: '80px 0', textAlign: 'center' }}>
              <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🛵</div>
              <h4 className="heading-font">No Delivery Agents Found</h4>
              <p className="text-muted">Register agents to manage order fulfillment.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-premium mb-0">
                <thead>
                  <tr>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email ID</th>
                    <th>Phone No</th>
                    <th>Current Hub (Address)</th>
                    <th>Assigned Seller</th>
                  </tr>
                </thead>
                <tbody>
                  {allDelivery.map((delivery) => {
                    return (
                      <tr key={delivery.id}>
                        <td>
                          <span className="delivery-name">{delivery.firstName}</span>
                        </td>
                        <td>
                          <span className="delivery-name">{delivery.lastName}</span>
                        </td>
                        <td>
                          <span style={{ color: '#64748b' }}>{delivery.emailId}</span>
                        </td>
                        <td>
                          <span className="delivery-phone">{delivery.phoneNo}</span>
                        </td>
                        <td>
                          <span className="text-muted" style={{ fontSize: '13px' }}>
                            {delivery.address.street}, {delivery.address.city}
                          </span>
                        </td>
                        <td>
                          <span className="seller-badge">
                            <i className="fas fa-store me-1"></i> {delivery.seller.firstName}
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

export default ViewAllDeliveryPersons;