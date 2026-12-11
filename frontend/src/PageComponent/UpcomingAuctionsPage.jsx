import React from "react";
import UpcomingAuctions from "./UpcomingAuctions";
import Footer from "../NavbarComponent/Footer";

const UpcomingAuctionsPage = () => {
    return (
        <div className="container-fluid p-0">
            <div className="bg-dark text-white text-center py-5 mb-5 shadow-sm" style={{ background: "linear-gradient(135deg, #1c2833 0%, #2c3e50 100%)" }}>
                <h1 className="display-4 fw-bold">All Upcoming Auctions</h1>
                <p className="lead opacity-75">Keep track of items that are coming soon to the bidding floor</p>
            </div>
            
            <div className="container mb-5 pb-5">
                <UpcomingAuctions />
            </div>

            <Footer />
        </div>
    );
};

export default UpcomingAuctionsPage;
