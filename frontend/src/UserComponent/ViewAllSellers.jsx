import { useState, useEffect } from "react";
import axios from "axios";
import React from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const ViewAllSellers = () => {
  const [allSeller, setAllSeller] = useState([]);

  const seller = JSON.parse(sessionStorage.getItem("active-seller"));
  const admin_jwtToken = sessionStorage.getItem("admin-jwtToken");

  let navigate = useNavigate();

  useEffect(() => {
    const getAllUsers = async () => {
      const allUsers = await retrieveAllUser();
      if (allUsers) {
        setAllSeller(allUsers.users);
      }
    };

    getAllUsers();
  }, []);

  const retrieveAllUser = async () => {
    const response = await axios.get(
      "http://localhost:9090/api/user/fetch/role-wise?role=Seller",
      {
        headers: {
          Authorization: "Bearer " + admin_jwtToken, // Replace with your actual JWT token
        },
      }
    );
    console.log(response.data);
    return response.data;
  };

  const deleteSeller = (userId, e) => {
    fetch("http://localhost:9090/api/user/delete/seller?sellerId=" + userId, {
      method: "DELETE",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: "Bearer " + admin_jwtToken,
      },
    })
      .then((result) => {
        result.json().then((res) => {
          if (res.success) {
            toast.success(res.responseMessage, {
              position: "top-center",
              autoClose: 1000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
            });

            setTimeout(() => {
              window.location.reload(true);
            }, 1000); // Redirect after 3 seconds
          } else if (!res.success) {
            toast.error(res.responseMessage, {
              position: "top-center",
              autoClose: 1000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
            });
            setTimeout(() => {
              window.location.reload(true);
            }, 1000); // Redirect after 3 seconds
          }
        });
      })
      .catch((error) => {
        console.error(error);
        toast.error("It seems server is down", {
          position: "top-center",
          autoClose: 1000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
        setTimeout(() => {
          window.location.reload(true);
        }, 1000); // Redirect after 3 seconds
      });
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
        
        .seller-name { font-weight: 600; color: #1e293b; }
        .seller-phone { color: #059669; font-weight: 600; font-family: monospace; }
        
        .btn-delete {
          background: #fee2e2;
          color: #dc2626;
          border: none;
          padding: 6px 14px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 700;
          transition: all 0.2s;
        }
        .btn-delete:hover { background: #fecaca; transform: translateY(-1px); }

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
          <h2 className="heading-font text-white m-0">Platform Sellers</h2>
          <p className="text-white-50 m-0 mt-1" style={{ fontSize: '0.9rem', fontWeight: 500 }}>
            Management console for active vendors and auctioneers
          </p>
        </div>
        
        <div className="card-body scroll-container" style={{ overflowY: "auto", padding: 0 }}>
          {allSeller.length === 0 ? (
            <div style={{ padding: '80px 0', textAlign: 'center' }}>
              <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🏪</div>
              <h4 className="heading-font">No Sellers Found</h4>
              <p className="text-muted">Direct vendor applications will appear here.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-premium mb-0">
                <thead>
                  <tr>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email Id</th>
                    <th>Phone No</th>
                    <th>Store / Address</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {allSeller.map((seller) => {
                    return (
                      <tr key={seller.id}>
                        <td>
                          <span className="seller-name">{seller.firstName}</span>
                        </td>
                        <td>
                          <span className="seller-name">{seller.lastName}</span>
                        </td>
                        <td>
                          <span style={{ color: '#64748b' }}>{seller.emailId}</span>
                        </td>
                        <td>
                          <span className="seller-phone">{seller.phoneNo}</span>
                        </td>
                        <td>
                          <span className="text-muted" style={{ fontSize: '13px' }}>
                            {seller.address.street}, {seller.address.city}
                          </span>
                        </td>
                        <td>
                          <button
                            onClick={() => deleteSeller(seller.id)}
                            className="btn-delete"
                          >
                            <i className="fas fa-trash-alt me-1"></i> Remove
                          </button>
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

export default ViewAllSellers;
