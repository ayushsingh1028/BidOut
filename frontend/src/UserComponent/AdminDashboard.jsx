import React, { useState, useEffect } from "react";
import axios from "axios";

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalOrders: 0,
        deliveredOrders: 0,
        pendingOrders: 0,
        totalRevenue: 0,
        totalProducts: 0,
        liveAuctions: 0,
        clearanceProducts: 0,
        soldProducts: 0,
        totalCustomers: 0,
        totalSellers: 0,
        totalDeliveryPersons: 0,
        totalCategories: 0,
        totalWalletDeposits: 0,
        recentOrders: [],
        topCategories: [],
    });
    const [loading, setLoading] = useState(true);
    const [lastUpdated, setLastUpdated] = useState(null);

    const jwtToken = sessionStorage.getItem("admin-jwtToken");

    const authHeaders = { headers: { Authorization: `Bearer ${jwtToken}` } };

    const fetchDashboardData = async () => {
        setLoading(true);
        try {
            const [ordersRes, productsRes, customersRes, deliveryRes, categoriesRes, transactionsRes] = 
                await Promise.allSettled([
                    axios.get("http://localhost:9090/api/order/fetch/all", authHeaders),
                    axios.get("http://localhost:9090/api/product/fetch/all"),
                    axios.get("http://localhost:9090/api/user/fetch/role-wise?role=Customer", authHeaders),
                    axios.get("http://localhost:9090/api/user/fetch/role-wise?role=Delivery", authHeaders),
                    axios.get("http://localhost:9090/api/category/fetch/all"),
                    axios.get("http://localhost:9090/api/wallet/transaction/fetch/all"),
                ]);

            const orders = ordersRes.status === "fulfilled" ? (ordersRes.value.data?.orders || []) : [];
            const products = productsRes.status === "fulfilled" ? (productsRes.value.data?.products || []) : [];
            const customers = customersRes.status === "fulfilled" ? (customersRes.value.data?.users || []) : [];
            const delivery = deliveryRes.status === "fulfilled" ? (deliveryRes.value.data?.users || []) : [];
            const categories = categoriesRes.status === "fulfilled" ? (categoriesRes.value.data?.categories || []) : [];
            const transactions = transactionsRes.status === "fulfilled" ? (transactionsRes.value.data?.transactions || []) : [];

            const totalRevenue = orders
                .filter(o => o?.status === "Delivered")
                .reduce((sum, o) => sum + parseFloat(o?.productOffer?.amount || 0), 0);

            const totalWalletDeposits = transactions
                .filter(t => t?.type === "Deposit")
                .reduce((sum, t) => sum + parseFloat(t?.amount || 0), 0);

            // Calculate unique sellers from products (as any customer who lists a product is a seller)
            const uniqueSellerIds = new Set(products.map(p => p?.seller?.id).filter(id => id));
            const totalSellers = uniqueSellerIds.size;

            // Category-wise product count
            const catMap = {};
            products.forEach(p => {
                const cat = p?.category?.name || "Unknown";
                catMap[cat] = (catMap[cat] || 0) + 1;
            });
            const topCategories = Object.entries(catMap)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 5)
                .map(([name, count]) => ({ name, count }));

            setStats({
                totalOrders: orders.length,
                deliveredOrders: orders.filter(o => o?.status === "Delivered").length,
                pendingOrders: orders.filter(o => o?.status !== "Delivered").length,
                totalRevenue,
                totalProducts: products.length,
                liveAuctions: products.filter(p => p?.status === "Available").length,
                clearanceProducts: products.filter(p => p?.status === "Clearance").length,
                soldProducts: products.filter(p => p?.status === "Sold").length,
                totalCustomers: customers.length,
                totalSellers: totalSellers,
                totalDeliveryPersons: delivery.length,
                totalCategories: categories.length,
                totalWalletDeposits,
                recentOrders: orders.slice(0, 8),
                topCategories,
            });
            setLastUpdated(new Date());
        } catch (err) {
            console.error("Dashboard fetch error:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchDashboardData(); }, []);

    const fmt = (n) => new Intl.NumberFormat("en-IN").format(Math.round(n));

    return (
        <div style={{ minHeight: "100vh", background: "#f0f2f5", padding: "24px", fontFamily: "'Inter', sans-serif" }}>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;600;700&display=swap');
                .ad-card { background: white; border-radius: 12px; box-shadow: 0 2px 12px rgba(0,0,0,0.07); padding: 24px; }
                .ad-stat-card { background: white; border-radius: 12px; box-shadow: 0 2px 12px rgba(0,0,0,0.07); padding: 20px 22px; display: flex; align-items: center; gap: 16px; transition: transform 0.2s, box-shadow 0.2s; cursor: default; }
                .ad-stat-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,0.12); }
                .ad-icon { width: 52px; height: 52px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink: 0; }
                .ad-label { font-size: 11px; font-weight: 600; color: #9ca3af; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px; }
                .ad-value { font-size: 22px; font-weight: 700; color: #1f2937; line-height: 1; }
                .ad-sub { font-size: 12px; color: #6b7280; margin-top: 4px; font-weight: 500; }
                .ad-section-title { font-family: 'Playfair Display', serif; font-size: 18px; font-weight: 700; color: #1f2937; margin-bottom: 16px; }
                .ad-table { width: 100%; border-collapse: collapse; }
                .ad-table th { font-size: 11px; font-weight: 700; color: #9ca3af; text-transform: uppercase; letter-spacing: 1px; padding: 10px 14px; text-align: left; border-bottom: 2px solid #f3f4f6; background: #f9fafb; }
                .ad-table td { padding: 13px 14px; border-bottom: 1px solid #f3f4f6; font-size: 13.5px; color: #374151; vertical-align: middle; }
                .ad-table tr:last-child td { border-bottom: none; }
                .ad-table tr:hover td { background: #f9fafb; }
                .badge-delivered { background: #dcfce7; color: #16a34a; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 700; }
                .badge-pending { background: #fff7ed; color: #ea580c; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 700; }
                .bar-outer { background: #f3f4f6; border-radius: 20px; height: 8px; flex: 1; }
                .bar-inner { height: 8px; border-radius: 20px; background: linear-gradient(90deg, #2c3e50, #4b6584); }
                .refresh-btn { background: #2c3e50; color: white; border: none; padding: 8px 20px; border-radius: 8px; font-family: 'Inter', sans-serif; font-weight: 600; font-size: 12px; cursor: pointer; letter-spacing: 0.5px; transition: all 0.2s; display: flex; align-items: center; gap: 8px; }
                .refresh-btn:hover { background: #1a252f; transform: translateY(-1px); }
            `}</style>

            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px" }}>
                <div>
                    <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "26px", fontWeight: 700, color: "#1f2937", margin: 0 }}>
                        📊 Admin Dashboard
                    </h1>
                    <p style={{ color: "#6b7280", fontSize: "13px", marginTop: "4px", marginBottom: 0 }}>
                        {lastUpdated ? `Last updated: ${lastUpdated.toLocaleTimeString()}` : "Loading platform analytics..."}
                    </p>
                </div>
                <button className="refresh-btn" onClick={fetchDashboardData} disabled={loading}>
                    {loading ? "⟳ Syncing..." : "⟳ Refresh"}
                </button>
            </div>

            {loading ? (
                <div style={{ textAlign: "center", padding: "80px 0" }}>
                    <div style={{ fontSize: "40px", marginBottom: "16px" }}>⏳</div>
                    <p style={{ color: "#6b7280", fontWeight: 600 }}>Fetching platform analytics...</p>
                </div>
            ) : (
                <>
                    {/* ── Revenue & Orders Row ── */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "20px" }}>
                        <div className="ad-stat-card">
                            <div className="ad-icon" style={{ background: "#dbeafe" }}>💰</div>
                            <div>
                                <div className="ad-label">Total Revenue</div>
                                <div className="ad-value" style={{ color: "#1d4ed8" }}>₹{fmt(stats.totalRevenue)}</div>
                                <div className="ad-sub">From delivered orders</div>
                            </div>
                        </div>
                        <div className="ad-stat-card">
                            <div className="ad-icon" style={{ background: "#dcfce7" }}>📦</div>
                            <div>
                                <div className="ad-label">Total Orders</div>
                                <div className="ad-value">{stats.totalOrders}</div>
                                <div className="ad-sub" style={{ color: "#16a34a" }}>{stats.deliveredOrders} delivered</div>
                            </div>
                        </div>
                        <div className="ad-stat-card">
                            <div className="ad-icon" style={{ background: "#fef3c7" }}>🕐</div>
                            <div>
                                <div className="ad-label">Pending Orders</div>
                                <div className="ad-value" style={{ color: "#d97706" }}>{stats.pendingOrders}</div>
                                <div className="ad-sub">Awaiting delivery</div>
                            </div>
                        </div>
                        <div className="ad-stat-card">
                            <div className="ad-icon" style={{ background: "#ede9fe" }}>👛</div>
                            <div>
                                <div className="ad-label">Wallet Deposits</div>
                                <div className="ad-value" style={{ color: "#7c3aed" }}>₹{fmt(stats.totalWalletDeposits)}</div>
                                <div className="ad-sub">Total top-ups</div>
                            </div>
                        </div>
                    </div>

                    {/* ── Products Row ── */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "20px" }}>
                        <div className="ad-stat-card">
                            <div className="ad-icon" style={{ background: "#f0fdf4" }}>🏷️</div>
                            <div>
                                <div className="ad-label">Total Products</div>
                                <div className="ad-value">{stats.totalProducts}</div>
                                <div className="ad-sub">All listings</div>
                            </div>
                        </div>
                        <div className="ad-stat-card">
                            <div className="ad-icon" style={{ background: "#fef2f2" }}>🔴</div>
                            <div>
                                <div className="ad-label">Live Auctions</div>
                                <div className="ad-value" style={{ color: "#dc2626" }}>{stats.liveAuctions}</div>
                                <div className="ad-sub">Bidding active</div>
                            </div>
                        </div>
                        <div className="ad-stat-card">
                            <div className="ad-icon" style={{ background: "#fff7ed" }}>🔖</div>
                            <div>
                                <div className="ad-label">50% Off / Clearance</div>
                                <div className="ad-value" style={{ color: "#ea580c" }}>{stats.clearanceProducts}</div>
                                <div className="ad-sub">Clearance active</div>
                            </div>
                        </div>
                        <div className="ad-stat-card">
                            <div className="ad-icon" style={{ background: "#f0fdf4" }}>✅</div>
                            <div>
                                <div className="ad-label">Sold Products</div>
                                <div className="ad-value" style={{ color: "#16a34a" }}>{stats.soldProducts}</div>
                                <div className="ad-sub">Successfully sold</div>
                            </div>
                        </div>
                    </div>

                    {/* ── Users Row ── */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "28px" }}>
                        <div className="ad-stat-card">
                            <div className="ad-icon" style={{ background: "#eff6ff" }}>👥</div>
                            <div>
                                <div className="ad-label">Total Customers</div>
                                <div className="ad-value">{stats.totalCustomers}</div>
                                <div className="ad-sub">Registered buyers</div>
                            </div>
                        </div>
                        <div className="ad-stat-card">
                            <div className="ad-icon" style={{ background: "#faf5ff" }}>🏪</div>
                            <div>
                                <div className="ad-label">Total Sellers</div>
                                <div className="ad-value">{stats.totalSellers}</div>
                                <div className="ad-sub">Active vendors</div>
                            </div>
                        </div>
                        <div className="ad-stat-card">
                            <div className="ad-icon" style={{ background: "#fff7ed" }}>🛵</div>
                            <div>
                                <div className="ad-label">Delivery Agents</div>
                                <div className="ad-value">{stats.totalDeliveryPersons}</div>
                                <div className="ad-sub">Delivery fleet</div>
                            </div>
                        </div>
                        <div className="ad-stat-card">
                            <div className="ad-icon" style={{ background: "#f0fdf4" }}>🗂️</div>
                            <div>
                                <div className="ad-label">Categories</div>
                                <div className="ad-value">{stats.totalCategories}</div>
                                <div className="ad-sub">Product categories</div>
                            </div>
                        </div>
                    </div>

                    {/* ── Bottom Row ── */}
                    <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: "20px" }}>
                        {/* Recent Orders Table */}
                        <div className="ad-card">
                            <div className="ad-section-title">🧾 Recent Orders</div>
                            {stats.recentOrders.length === 0 ? (
                                <p style={{ color: "#9ca3af", textAlign: "center", padding: "40px 0" }}>No orders found.</p>
                            ) : (
                                <div style={{ overflowX: "auto" }}>
                                    <table className="ad-table">
                                        <thead>
                                            <tr>
                                                <th>Product</th>
                                                <th>Buyer</th>
                                                <th>Amount</th>
                                                <th>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {stats.recentOrders.map((order, i) => (
                                                <tr key={i}>
                                                    <td>
                                                        <div style={{ fontWeight: 600, fontSize: "13px" }}>{order?.product?.name || "—"}</div>
                                                        <div style={{ color: "#9ca3af", fontSize: "11px" }}>{order?.orderId?.substring(0, 16)}...</div>
                                                    </td>
                                                    <td>{order?.user?.firstName || "—"}</td>
                                                    <td style={{ fontWeight: 700, color: "#16a34a" }}>₹{fmt(order?.productOffer?.amount || 0)}</td>
                                                    <td>
                                                        <span className={order?.status === "Delivered" ? "badge-delivered" : "badge-pending"}>
                                                            {order?.status || "—"}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>

                        {/* Top Categories */}
                        <div className="ad-card">
                            <div className="ad-section-title">📂 Products by Category</div>
                            {stats.topCategories.length === 0 ? (
                                <p style={{ color: "#9ca3af", textAlign: "center", padding: "40px 0" }}>No data.</p>
                            ) : (
                                <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                                    {stats.topCategories.map((cat, i) => {
                                        const maxCount = stats.topCategories[0]?.count || 1;
                                        const pct = Math.round((cat.count / maxCount) * 100);
                                        const colors = ["#3b82f6", "#8b5cf6", "#f59e0b", "#10b981", "#ef4444"];
                                        return (
                                            <div key={i}>
                                                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                                                    <span style={{ fontSize: "13px", fontWeight: 600, color: "#374151" }}>{cat.name}</span>
                                                    <span style={{ fontSize: "12px", fontWeight: 700, color: colors[i] }}>{cat.count} items</span>
                                                </div>
                                                <div className="bar-outer">
                                                    <div className="bar-inner" style={{ width: `${pct}%`, background: colors[i] }}></div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                            {/* Platform Health */}
                            <div style={{ marginTop: "28px", paddingTop: "20px", borderTop: "1px solid #f3f4f6" }}>
                                <div style={{ fontSize: "13px", fontWeight: 700, color: "#6b7280", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "14px" }}>
                                    Platform Health
                                </div>
                                {[
                                    { label: "Order Fulfillment", val: stats.totalOrders ? Math.round((stats.deliveredOrders / stats.totalOrders) * 100) : 0, color: "#10b981" },
                                    { label: "Live Auction Rate", val: stats.totalProducts ? Math.round((stats.liveAuctions / stats.totalProducts) * 100) : 0, color: "#ef4444" },
                                    { label: "Sold-out Rate", val: stats.totalProducts ? Math.round((stats.soldProducts / stats.totalProducts) * 100) : 0, color: "#3b82f6" },
                                ].map((metric, i) => (
                                    <div key={i} style={{ marginBottom: "14px" }}>
                                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
                                            <span style={{ fontSize: "12px", fontWeight: 500, color: "#6b7280" }}>{metric.label}</span>
                                            <span style={{ fontSize: "12px", fontWeight: 700, color: metric.color }}>{metric.val}%</span>
                                        </div>
                                        <div className="bar-outer">
                                            <div className="bar-inner" style={{ width: `${metric.val}%`, background: metric.color }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default AdminDashboard;
