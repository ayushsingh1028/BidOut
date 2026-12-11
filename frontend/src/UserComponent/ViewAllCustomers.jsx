import { useState, useEffect } from "react";
import axios from "axios";
import React from "react";

const ViewAllCustomers = () => {
  const [allCustomer, setAllCustomer] = useState([]);

  const admin_jwtToken = sessionStorage.getItem("admin-jwtToken");

  useEffect(() => {
    const getAllUsers = async () => {
      const allUsers = await retrieveAllUser();
      if (allUsers) {
        setAllCustomer(allUsers.users);
      }
    };

    getAllUsers();
  }, []);

  const retrieveAllUser = async () => {
    const response = await axios.get(
      "http://localhost:9090/api/user/fetch/role-wise?role=Customer",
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
        
        .customer-name { font-weight: 600; color: #1e293b; }
        .customer-email { color: #64748b; font-size: 0.85rem; }
        .customer-phone { color: #059669; font-weight: 600; font-family: monospace; }
        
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
          <h2 className="heading-font text-white m-0">All Customers</h2>
          <p className="text-white-50 m-0 mt-1" style={{ fontSize: '0.9rem', fontWeight: 500 }}>
            Management console for registered bidding participants
          </p>
        </div>
        
        <div className="card-body scroll-container" style={{ overflowY: "auto", padding: 0 }}>
          {allCustomer.length === 0 ? (
            <div style={{ padding: '80px 0', textAlign: 'center' }}>
              <div style={{ fontSize: '4rem', marginBottom: '16px' }}>👥</div>
              <h4 className="heading-font">No Customers Found</h4>
              <p className="text-muted">Wait for participants to join the platform.</p>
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
                    <th>Address</th>
                  </tr>
                </thead>
                <tbody>
                  {allCustomer.map((customer) => {
                    return (
                      <tr key={customer.id}>
                        <td>
                          <span className="customer-name">{customer.firstName}</span>
                        </td>
                        <td>
                          <span className="customer-name">{customer.lastName}</span>
                        </td>
                        <td>
                          <span className="customer-email">{customer.emailId}</span>
                        </td>
                        <td>
                          <span className="customer-phone">{customer.phoneNo}</span>
                        </td>
                        <td>
                          <span className="text-muted" style={{ fontSize: '13px' }}>
                            {customer.address.street}, {customer.address.city} - {customer.address.pincode}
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

export default ViewAllCustomers;