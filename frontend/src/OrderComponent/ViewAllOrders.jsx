// import { useState, useEffect } from "react";
// import axios from "axios";
// import React from "react";

// const ViewAllOrders = () => {
//   const [orders, setOrders] = useState([]);

//   const [orderId, setOrderId] = useState("");
//   const [tempOrderId, setTempOrderId] = useState("");

//   const admin_jwtToken = sessionStorage.getItem("admin-jwtToken");

//   useEffect(() => {
//     const getAllOrders = async () => {
//       let allOrders;
//       if (orderId) {
//         allOrders = await retrieveOrdersById();
//       } else {
//         allOrders = await retrieveAllorders();
//       }

//       if (allOrders) {
//         setOrders(allOrders.orders);
//       }
//     };

//     getAllOrders();
//   }, [orderId]);

//   const retrieveAllorders = async () => {
//     const response = await axios.get(
//       "http://localhost:9090/api/order/fetch/all",
//       {
//         headers: {
//           Authorization: "Bearer " + admin_jwtToken,
//         },
//       }
//     );
//     console.log(response.data);
//     return response.data;
//   };

//   const retrieveOrdersById = async () => {
//     const response = await axios.get(
//       "http://localhost:9090/api/order/fetch?orderId=" + orderId
//     );
//     console.log(response.data);
//     return response.data;
//   };

//   const formatDateFromEpoch = (epochTime) => {
//     const date = new Date(Number(epochTime));
//     const formattedDate = date.toLocaleString();
//     return formattedDate;
//   };

//   const searchOrderById = (e) => {
//     e.preventDefault();
//     setOrderId(tempOrderId);
//   };

//   const getStatusBadge = (status) => {
//     const badges = {
//       Pending: "badge bg-warning text-dark",
//       Processing: "badge bg-info text-white",
//       Delivered: "badge bg-success",
//       Cancelled: "badge bg-danger"
//     };
//     return badges[status] || "badge bg-secondary";
//   };

//   return (
//     <div className="mt-4 mb-5">
//       <div className="container-fluid px-4">
//         {/* Header Section */}
//         <div className="row mb-4">
//           <div className="col-12">
//             <div className="d-flex justify-content-between align-items-center">
//               <div>
//                 <h1 className="text-color mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.5rem", fontWeight: "600" }}>
//                   All Orders
//                 </h1>
//                 <p className="text-secondary mb-0">View and manage all customer orders</p>
//               </div>
//               <div className="text-end">
//                 <span className="badge bg-color custom-bg-text px-3 py-2" style={{ fontSize: "1rem" }}>
//                   {orders.length} Orders
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Search Section */}
//         <div className="row mb-4">
//           <div className="col-12">
//             <div className="card border-0 shadow-sm" style={{ borderRadius: "1rem" }}>
//               <div className="card-body py-3">
//                 <form className="row g-3 align-items-center" onSubmit={searchOrderById}>
//                   <div className="col-auto">
//                     <label className="text-color fw-semibold">
//                       <i className="fas fa-search me-2"></i>Search Order
//                     </label>
//                   </div>
//                   <div className="col-auto" style={{ minWidth: "300px" }}>
//                     <input
//                       type="text"
//                       className="form-control"
//                       placeholder="Enter Order ID..."
//                       onChange={(e) => setTempOrderId(e.target.value)}
//                       value={tempOrderId}
//                       style={{
//                         borderRadius: "0.5rem",
//                         border: "2px solid #e0e0e0",
//                         padding: "0.5rem 1rem"
//                       }}
//                     />
//                   </div>
//                   <div className="col-auto">
//                     <button
//                       type="submit"
//                       className="btn bg-color custom-bg-text px-4"
//                       style={{ borderRadius: "0.5rem" }}
//                     >
//                       <i className="fas fa-search me-2"></i>Search
//                     </button>
//                   </div>
//                   {orderId && (
//                     <div className="col-auto">
//                       <button
//                         type="button"
//                         className="btn btn-outline-secondary px-4"
//                         onClick={() => {
//                           setOrderId("");
//                           setTempOrderId("");
//                         }}
//                         style={{ borderRadius: "0.5rem" }}
//                       >
//                         <i className="fas fa-times me-2"></i>Clear
//                       </button>
//                     </div>
//                   )}
//                 </form>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Orders Table Section */}
//         <div className="row">
//           <div className="col-12">
//             <div className="card border-0 shadow-sm" style={{ borderRadius: "1rem" }}>
//               <div className="card-body p-0">
//                 <div className="table-responsive">
//                   <table className="table table-hover mb-0" style={{ fontSize: "0.85rem" }}>
//                     <thead className="bg-color custom-bg-text">
//                       <tr>
//                         <th scope="col" className="py-3 px-3">ID</th>
//                         <th scope="col" className="py-3 px-3">Image</th>
//                         <th scope="col" className="py-3 px-3">Product</th>
//                         <th scope="col" className="py-3 px-3">Category</th>
//                         <th scope="col" className="py-3 px-3">Seller</th>
//                         <th scope="col" className="py-3 px-3">Ask</th>
//                         <th scope="col" className="py-3 px-3">Win</th>
//                         <th scope="col" className="py-3 px-3 text-center">Qty</th>
//                         <th scope="col" className="py-3 px-3">Customer</th>
//                         <th scope="col" className="py-3 px-3">Status</th>
//                         <th scope="col" className="py-3 px-3">Delivery</th>
//                         <th scope="col" className="py-3 px-3">Contact</th>
//                         <th scope="col" className="py-3 px-3">Time</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {orders.length === 0 ? (
//                         <tr>
//                           <td colSpan="13" className="text-center py-5">
//                             <div className="text-secondary">
//                               <i className="fas fa-shopping-cart fa-3x mb-3 d-block"></i>
//                               <h5>No Orders Found</h5>
//                               <p className="mb-0">Orders will appear here once customers make purchases</p>
//                             </div>
//                           </td>
//                         </tr>
//                       ) : (
//                         orders.map((order, index) => {
//                           return (
//                             <tr key={index} style={{ borderBottom: "1px solid #f0f0f0" }}>
//                               <td className="px-3 py-3 align-middle">
//                                 <span className="badge bg-light text-color border px-2 py-1" style={{ fontSize: "0.75rem" }}>
//                                   {order.orderId}
//                                 </span>
//                               </td>
//                               <td className="px-3 py-3">
//                                 <div style={{ width: "50px", height: "50px", borderRadius: "0.5rem", overflow: "hidden", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" }}>
//                                   <img
//                                     src={
//                                       "http://localhost:9090/api/product/" +
//                                       order.product.image1
//                                     }
//                                     className="img-fluid"
//                                     alt="product"
//                                     style={{ width: "100%", height: "100%", objectFit: "cover" }}
//                                   />
//                                 </div>
//                               </td>
//                               <td className="px-3 py-3 align-middle">
//                                 <div className="fw-semibold text-color" style={{ fontSize: "0.85rem", maxWidth: "120px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
//                                   {order.product.name}
//                                 </div>
//                               </td>
//                               <td className="px-3 py-3 align-middle">
//                                 <span className="badge bg-light text-secondary border px-2 py-1" style={{ fontSize: "0.7rem" }}>
//                                   {order.product.category.name}
//                                 </span>
//                               </td>
//                               <td className="px-3 py-3 align-middle">
//                                 <span className="text-color" style={{ fontSize: "0.85rem" }}>
//                                   {order.product.seller.firstName}
//                                 </span>
//                               </td>
//                               <td className="px-3 py-3 align-middle">
//                                 <div className="text-color fw-semibold" style={{ fontSize: "0.85rem" }}>₹{order.product.price}</div>
//                               </td>
//                               <td className="px-3 py-3 align-middle">
//                                 <div className="text-success fw-bold" style={{ fontSize: "0.85rem" }}>₹{order.productOffer.amount}</div>
//                               </td>
//                               <td className="px-3 py-3 align-middle text-center">
//                                 <span className="fw-semibold" style={{ fontSize: "0.85rem" }}>{order.quantity}</span>
//                               </td>
//                               <td className="px-3 py-3 align-middle">
//                                 <span className="text-color" style={{ fontSize: "0.85rem" }}>
//                                   {order.user.firstName}
//                                 </span>
//                               </td>
//                               <td className="px-3 py-3 align-middle">
//                                 <span className={getStatusBadge(order.status)} style={{ fontSize: "0.7rem", padding: "0.3rem 0.6rem" }}>
//                                   {order.status}
//                                 </span>
//                               </td>
//                               <td className="px-3 py-3 align-middle">
//                                 {order.deliveryPerson ? (
//                                   <span className="text-color" style={{ fontSize: "0.85rem" }}>
//                                     {order.deliveryPerson.firstName}
//                                   </span>
//                                 ) : (
//                                   <span className="badge bg-warning text-dark" style={{ fontSize: "0.7rem", padding: "0.25rem 0.5rem" }}>
//                                     Pending
//                                   </span>
//                                 )}
//                               </td>
//                               <td className="px-3 py-3 align-middle">
//                                 {order.deliveryPerson ? (
//                                   <span className="text-color" style={{ fontSize: "0.8rem" }}>
//                                     {order.deliveryPerson.phoneNo}
//                                   </span>
//                                 ) : (
//                                   <span className="badge bg-warning text-dark" style={{ fontSize: "0.7rem", padding: "0.25rem 0.5rem" }}>
//                                     Pending
//                                   </span>
//                                 )}
//                               </td>
//                               <td className="px-3 py-3 align-middle">
//                                 {order.deliveryDate ? (
//                                   <span className="text-color" style={{ fontSize: "0.75rem", maxWidth: "100px", display: "block" }}>
//                                     {order.deliveryDate}<br/>{order.deliveryTime}
//                                   </span>
//                                 ) : (
//                                   <span className="badge bg-warning text-dark" style={{ fontSize: "0.7rem", padding: "0.25rem 0.5rem" }}>
//                                     Pending
//                                   </span>
//                                 )}
//                               </td>
//                             </tr>
//                           );
//                         })
//                       )}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         tbody tr:hover {
//           background-color: #f8f9fa;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default ViewAllOrders;

//2nd option
import { useState, useEffect } from "react";
import axios from "axios";
import React from "react";

const ViewAllOrders = () => {
  const [orders, setOrders] = useState([]);

  const [orderId, setOrderId] = useState("");
  const [tempOrderId, setTempOrderId] = useState("");

  const admin_jwtToken = sessionStorage.getItem("admin-jwtToken");

  useEffect(() => {
    const getAllOrders = async () => {
      let allOrders;
      if (orderId) {
        allOrders = await retrieveOrdersById();
      } else {
        allOrders = await retrieveAllorders();
      }

      if (allOrders) {
        setOrders(allOrders.orders);
      }
    };

    getAllOrders();
  }, [orderId]);

  const retrieveAllorders = async () => {
    const response = await axios.get(
      "http://localhost:9090/api/order/fetch/all",
      {
        headers: {
          Authorization: "Bearer " + admin_jwtToken,
        },
      }
    );
    console.log(response.data);
    return response.data;
  };

  const retrieveOrdersById = async () => {
    const response = await axios.get(
      "http://localhost:9090/api/order/fetch?orderId=" + orderId
    );
    console.log(response.data);
    return response.data;
  };

  const formatDateFromEpoch = (epochTime) => {
    const date = new Date(Number(epochTime));
    const formattedDate = date.toLocaleString();
    return formattedDate;
  };

  const searchOrderById = (e) => {
    e.preventDefault();
    setOrderId(tempOrderId);
  };

  const getStatusBadge = (status) => {
    const badges = {
      Pending: "badge bg-warning text-dark",
      Processing: "badge bg-info text-white",
      Delivered: "badge bg-success",
      Cancelled: "badge bg-danger"
    };
    return badges[status] || "badge bg-secondary";
  };

  return (
    <div className="mt-4 mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>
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
          padding: 2.5rem 2rem;
          border-bottom: none;
        }

        .search-card {
          border: none;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
          border-radius: 10px;
          margin-bottom: 24px;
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
          white-space: nowrap;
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

        .status-badge {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }
        
        .badge-win { color: #059669; font-weight: 700; }
        
        .scroll-container::-webkit-scrollbar {
          width: 5px;
          height: 5px;
        }
        
        .scroll-container::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 3px;
        }
      `}</style>

      <div className="container-fluid px-4">
        {/* Header Section */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h1 className="heading-font text-dark mb-1" style={{ fontSize: "2.5rem" }}>
                  All Orders
                </h1>
                <p className="text-secondary mb-0" style={{ fontWeight: 500 }}>Global customer purchase history & fulfillment status</p>
              </div>
              <div className="text-end">
                <span className="badge px-4 py-2" style={{ background: '#2c3e50', color: 'white', fontSize: "0.95rem", borderRadius: '8px' }}>
                   {orders.length} Total Orders
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Search Section */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="card search-card">
              <div className="card-body py-3">
                <form className="row g-3 align-items-center" onSubmit={searchOrderById}>
                  <div className="col-auto">
                    <label className="fw-bold text-dark small text-uppercase" style={{ letterSpacing: '0.5px' }}>
                      <i className="fas fa-search me-2 text-primary"></i>Track Order
                    </label>
                  </div>
                  <div className="col-auto" style={{ minWidth: "320px" }}>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter Order ID to fetch details..."
                      onChange={(e) => setTempOrderId(e.target.value)}
                      value={tempOrderId}
                      style={{
                        borderRadius: "8px",
                        border: "1.5px solid #e2e8f0",
                        padding: "0.6rem 1.2rem",
                        fontSize: '0.9rem'
                      }}
                    />
                  </div>
                  <div className="col-auto">
                    <button
                      type="submit"
                      className="btn px-4 py-2"
                      style={{ background: '#2c3e50', color: 'white', borderRadius: "8px", fontWeight: 600, fontSize: '0.9rem' }}
                    >
                      Search
                    </button>
                  </div>
                  {orderId && (
                    <div className="col-auto">
                      <button
                        type="button"
                        className="btn btn-outline-danger px-4 py-2"
                        onClick={() => {
                          setOrderId("");
                          setTempOrderId("");
                        }}
                        style={{ borderRadius: "8px", fontWeight: 600, fontSize: '0.9rem' }}
                      >
                        Reset
                      </button>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Orders Table Section */}
        <div className="row">
          <div className="col-12">
            <div className="card premium-card">
              <div className="card-body p-0">
                <div className="table-responsive scroll-container">
                  <table className="table table-premium mb-0">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Product</th>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Seller</th>
                        <th>Ask Price</th>
                        <th>Win Price</th>
                        <th>Qty</th>
                        <th>Customer</th>
                        <th>Status</th>
                        <th>Delivery Agent</th>
                        <th>Contact</th>
                        <th>Timeline</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.length === 0 ? (
                        <tr>
                          <td colSpan="13" className="text-center py-5">
                            <div style={{ padding: '40px 0' }}>
                              <span style={{ fontSize: '3rem' }}>🛍️</span>
                              <h5 className="heading-font mt-3">No Orders Recorded</h5>
                              <p className="text-muted">Purchase data will appear here once users start bidding.</p>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        orders.map((order, index) => {
                          return (
                            <tr key={index}>
                              <td className="align-middle">
                                <span className="badge bg-light text-dark border px-2 py-2" style={{ fontSize: "0.75rem", fontFamily: 'monospace' }}>
                                  #{order.orderId.substring(0, 12)}
                                </span>
                              </td>
                              <td className="align-middle">
                                <img
                                  src={"http://localhost:9090/api/product/" + order.product.image1}
                                  alt="product"
                                  style={{ width: "50px", height: "50px", borderRadius: "8px", objectFit: "cover", boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}
                                />
                              </td>
                              <td className="align-middle fw-600 text-dark" style={{ minWidth: '150px' }}>
                                {order.product.name}
                              </td>
                              <td className="align-middle">
                                <span className="small fw-semibold text-muted bg-light px-2 py-1 rounded">
                                  {order.product.category.name}
                                </span>
                              </td>
                              <td className="align-middle text-secondary fw-500">
                                {order.product.seller.firstName}
                              </td>
                              <td className="align-middle fw-500">₹{order.product.price}</td>
                              <td className="align-middle badge-win">₹{order.productOffer.amount}</td>
                              <td className="align-middle text-center fw-700">{order.quantity}</td>
                              <td className="align-middle font-weight-500">
                                {order.user.firstName}
                              </td>
                              <td className="align-middle">
                                <span className={`status-badge ${
                                  order.status === 'Delivered' ? 'bg-success text-white' : 
                                  order.status === 'Cancelled' ? 'bg-danger text-white' : 'bg-warning text-dark'
                                }`}>
                                  {order.status}
                                </span>
                              </td>
                              <td className="align-middle">
                                {order.deliveryPerson ? order.deliveryPerson.firstName : <span className="text-muted italic small">Unassigned</span>}
                              </td>
                              <td className="align-middle small">
                                {order.deliveryPerson?.phoneNo || '—'}
                              </td>
                              <td className="align-middle" style={{ minWidth: '140px' }}>
                                {order.deliveryDate ? (
                                  <div style={{ fontSize: '11px', lineHeight: '1.4' }}>
                                    <div className="fw-bold">{order.deliveryDate}</div>
                                    <div className="text-muted">{order.deliveryTime}</div>
                                  </div>
                                ) : (
                                  <span className="text-muted small">Pending...</span>
                                )}
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        tbody tr:hover {
          background-color: #f8f9fa;
        }
      `}</style>
    </div>
  );
};

export default ViewAllOrders;