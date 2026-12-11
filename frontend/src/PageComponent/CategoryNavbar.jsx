import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import upcomingElectronics from "../images/upcoming_electronics.png";
import upcomingCollectibles from "../images/upcoming_collectibles.png";
import upcomingWatch from "../images/upcoming_watch.png";
import upcomingArt from "../images/upcoming_art.png";
import upcomingFurniture from "../images/upcoming_furniture.png";
import upcomingGaming from "../images/upcoming_gaming.png";

const CategoryNavbar = () => {
    const [categories, setCategories] = useState([]);
    const [hoveredCategory, setHoveredCategory] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await axios.get("/api/category/fetch/all");
                if (response.data && response.data.categories) {
                    const filtered = response.data.categories.filter(c => c.name !== "Automobiles");
                    setCategories(filtered);
                }
            } catch (error) {
                console.error("Error fetching categories:", error);
            }
        };
        fetchCategories();
    }, []);

    const handleCategoryClick = (cat) => {
        navigate(`/explore/category/${cat.id}/${cat.name}`);
        setHoveredCategory(null);
    };

    const handleSubClick = (catId, catName) => {
        navigate(`/explore/category/${catId}/${catName}`);
        setHoveredCategory(null);
    };

    // Comprehensive Mapping for eBay-style richness
    const megaData = {
        "Electronics": {
            brands: ["Apple", "Sony", "Samsung", "Bose", "LG"],
            sub: ["Audio & Headphones", "Cameras & Lenses", "Smart Home", "Gaming Consoles", "Laptops & Tablets"],
            img: upcomingElectronics
        },
        "Collectibles": {
            brands: ["PSA Graded", "Funko", "Topps", "Heritage", "LEGO"],
            sub: ["Rare Coins & Stamps", "Trading Cards", "Vintage Toys", "Sports Memorabilia", "Limited Editions"],
            img: upcomingCollectibles
        },
        "Watches & Luxury": {
            brands: ["Rolex", "Omega", "Patek Philippe", "TAG Heuer", "Cartier"],
            sub: ["Mechanical Watches", "Chronographs", "Vintage Timepieces", "Luxury Accessories", "Certified Pre-Owned"],
            img: upcomingWatch
        },
        "Watches": {
            brands: ["Rolex", "Omega", "Seiko", "TAG Heuer", "Tissot"],
            sub: ["Mechanical Watches", "Chronographs", "Diver Watches", "Vintage Timepieces", "Smartwatches"],
            img: upcomingWatch
        },
        "Art & Antiques": {
            brands: ["Christie's", "Sotheby's", "Bonhams", "Heritage Auctions"],
            sub: ["Fine Paintings", "Sculptures", "Vintage Furniture", "Porcelain & Silver", "Rare Prints"],
            img: upcomingArt
        },
        "Jewelry & Gemstones": {
            brands: ["Tiffany & Co.", "Cartier", "Bvlgari", "Van Cleef & Arpels", "Harry Winston"],
            sub: ["Diamond Rings", "Gold Necklaces", "Loose Gemstones", "Estate Jewelry", "Bracelets & Earrings"],
            img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=900"
        },
        "Vehicles & Automotive": {
            brands: ["Porsche", "Mercedes-Benz", "BMW", "Ferrari", "Ducati"],
            sub: ["Classic Cars", "Luxury Sedans", "Sports Bikes", "Vintage Motorcycles", "Collector Parts"],
            img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=900"
        },
        "Real Estate & Property": {
            brands: ["Sotheby's Realty", "Christie's Real Estate", "Knight Frank", "Savills"],
            sub: ["Luxury Villas", "Urban Penthouses", "Commercial Plots", "Vacation Homes", "Investment Properties"],
            img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=900"
        },
        "Mobile": {
            brands: ["Apple iPhone", "Samsung Galaxy", "Google Pixel", "OnePlus", "Xiaomi"],
            sub: ["5G Smartphones", "Refurbished", "Budget Phones", "Gaming Phones", "Accessories"],
            img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=900"
        },
        "Laptop": {
            brands: ["MacBook Pro", "Dell XPS", "HP Spectre", "Lenovo ThinkPad", "ASUS ROG"],
            sub: ["Gaming Laptops", "Ultrabooks", "Workstations", "Tablets", "Peripherals"],
            img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=900"
        },
        "Fashion & Lifestyle": {
            brands: ["Nike", "Adidas", "Zara", "Gucci", "Levis"],
            sub: ["Men's Wear", "Women's Collection", "Footwear", "Watches", "Jewelry"],
            img: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=900"
        },
        "Home & Kitchen": {
            brands: ["Dyson", "Philips", "IKEA", "Samsung Home", "Bosch"],
            sub: ["Kitchen Appliances", "Smart Home", "Interior Decor", "Cookware", "Garden Tools"],
            img: upcomingFurniture
        },
        "Home & Furniture": {
            brands: ["Herman Miller", "IKEA", "West Elm", "Restoration Hardware", "Ashley"],
            sub: ["Living Room", "Dining Sets", "Antique Decor", "Office Furniture", "Lighting"],
            img: upcomingFurniture
        },
        "Art & Collectibles": {
            brands: ["Christie's", "Sotheby's", "Heritage Auctions", "The Art Box"],
            sub: ["Fine Art", "Rare Coins", "Comics & Manga", "Antique Furniture", "Memorabilia"],
            img: upcomingArt
        },
        "Sports & Fitness": {
            brands: ["Under Armour", "Decathlon", "Puma", "Reebok", "Peloton"],
            sub: ["Gym Equipment", "Outdoor Gear", "Cycling", "Sportswear", "Yoga Tech"],
            img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=900"
        },
        "Books & Stationery": {
            brands: ["Penguin Docs", "Moleskine", "Parker", "Amazon Kindle"],
            sub: ["Rare Editions", "Bestsellers", "Office Supplies", "Academic", "Graphic Novels"],
            img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=900"
        },
        "Industrial & Tools": {
            brands: ["DeWalt", "Makita", "Bosch Industrial", "3M", "Caterpillar"],
            sub: ["Power Tools", "Safety Gear", "Heavy Machinery", "Construction", "Electrical Fixes"],
            img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=900"
        },
        "Electronics & Gadgets": {
            brands: ["Sony", "Bose", "DJI", "GoPro", "Logitech"],
            sub: ["Audio Gear", "Drones", "Smart Wearables", "PC Gaming", "Home Entertainment"],
            img: upcomingElectronics
        },
        "Gaming": {
            brands: ["PlayStation", "Xbox", "Nintendo", "Razer", "NVIDIA"],
            sub: ["Consoles", "Retro Games", "Gaming PCs", "Controllers", "VR Headsets"],
            img: upcomingGaming
        },
        "Beauty and personal Care": {
            brands: ["L'Oreal", "Dyson Beauty", "Estée Lauder", "MAC", "Sephora"],
            sub: ["Skincare", "Haircare", "Fragrances", "Grooming Kits", "Luxury Sets"],
            img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=900"
        }
    };

    const getCategoryData = (name = "") => {
        if (megaData[name]) return megaData[name];

        const lower = name.toLowerCase();
        const keywordMap = [
            [["electron", "gadget", "audio", "camera"], megaData["Electronics"]],
            [["collect", "coin", "memorabilia", "card"], megaData["Collectibles"]],
            [["watch", "timepiece", "luxury"], megaData["Watches & Luxury"]],
            [["art", "antique", "paint", "sculpt"], megaData["Art & Antiques"]],
            [["jewel", "gem", "diamond", "gold"], megaData["Jewelry & Gemstones"]],
            [["vehicle", "auto", "car", "bike", "motor"], megaData["Vehicles & Automotive"]],
            [["estate", "property", "house", "villa"], megaData["Real Estate & Property"]],
            [["furniture", "home", "kitchen", "decor"], megaData["Home & Furniture"]],
            [["gaming", "console", "game"], megaData["Gaming"]],
            [["mobile", "phone"], megaData["Mobile"]],
            [["laptop", "computer", "pc"], megaData["Laptop"]],
            [["fashion", "cloth", "wear", "apparel"], megaData["Fashion & Lifestyle"]],
            [["sport", "fitness", "gym"], megaData["Sports & Fitness"]],
            [["book", "stationery"], megaData["Books & Stationery"]],
            [["tool", "industrial"], megaData["Industrial & Tools"]],
            [["beauty", "care", "cosmetic"], megaData["Beauty and personal Care"]],
        ];

        for (const [keywords, entry] of keywordMap) {
            if (keywords.some((k) => lower.includes(k))) {
                return entry;
            }
        }

        return {
            brands: ["Premium Picks", "Top Rated", "Best Deals", "New Arrivals"],
            sub: ["Trending Now", "Popular Bids", "Near Completion", "Verified Sellers"],
            img: upcomingCollectibles
        };
    };

    return (
        <nav className="category-navbar-container mt-2">
            <style>{`
                .category-navbar-container {
                    position: relative;
                    background: #fff;
                    border-bottom: 2px solid #f8f9fa;
                    z-index: 1000;
                    padding: 0 5%;
                }
                .nav-items-list {
                    display: flex;
                    list-style: none;
                    margin: 0;
                    padding: 0;
                    overflow-x: auto;
                    scrollbar-width: none;
                }
                .nav-items-list::-webkit-scrollbar {
                    display: none;
                }
                .nav-item-link {
                    padding: 12px 18px;
                    color: #4a4a4a;
                    font-size: 14px;
                    font-weight: 600;
                    cursor: pointer;
                    white-space: nowrap;
                    transition: all 0.3s ease;
                    border-bottom: 3px solid transparent;
                }
                .nav-item-link:hover {
                    color: #2c3e50;
                    border-bottom-color: #2c3e50;
                }
                
                .mega-menu-overlay {
                    position: absolute;
                    top: 100%;
                    left: 0;
                    width: 100%;
                    height: 380px; /* Fixed uniform height for all */
                    background: #fff;
                    background-size: cover;
                    background-position: center;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.2);
                    border-top: 1px solid rgba(255,255,255,0.1);
                    display: flex;
                    padding: 50px 8%;
                    opacity: 0;
                    visibility: hidden;
                    transform: translateY(10px);
                    transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
                    border-bottom-left-radius: 1.5rem;
                    border-bottom-right-radius: 1.5rem;
                    overflow: hidden;
                    position: absolute;
                }
                .mega-menu-overlay::before {
                    content: "";
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: linear-gradient(90deg, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.75) 50%, rgba(15, 23, 42, 0.4) 100%);
                    z-index: 1;
                }
                .category-navbar-container:hover .mega-menu-overlay.active {
                    opacity: 1;
                    visibility: visible;
                    transform: translateY(0);
                }
                .mega-column {
                    position: relative;
                    z-index: 2;
                    flex: 1;
                    padding-right: 40px;
                    display: flex;
                    flex-direction: column;
                }
                .mega-column h6 {
                    font-weight: 800;
                    font-size: 14px;
                    text-transform: uppercase;
                    letter-spacing: 1.5px;
                    margin-bottom: 25px;
                    color: #fff;
                    border-left: 3px solid #3b82f6;
                    padding-left: 12px;
                }
                .mega-column ul {
                    list-style: none;
                    padding: 0;
                    margin: 0;
                }
                .mega-column li {
                    padding: 10px 0;
                    color: rgba(255, 255, 255, 0.7);
                    font-size: 14px;
                    cursor: pointer;
                    transition: all 0.2s;
                    display: block;
                    font-weight: 500;
                }
                .mega-column li:hover {
                    color: #fff;
                    transform: translateX(8px);
                }
                .mega-banner-box {
                    position: relative;
                    z-index: 2;
                    flex: 1.8;
                    border-radius: 1rem;
                    overflow: hidden;
                    height: 100%; 
                    box-shadow: 0 20px 40px rgba(0,0,0,0.3);
                    border: 1px solid rgba(255,255,255,0.1);
                }
                .mega-banner-img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transition: transform 0.6s ease;
                }
                .mega-banner-box:hover .mega-banner-img {
                    transform: scale(1.05);
                }
                .mega-banner-content {
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 100%;
                    padding: 25px;
                    background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%);
                    color: #fff;
                }
                .mega-banner-content h4 {
                    font-weight: 800;
                    font-size: 1.5rem;
                    margin: 0;
                }
                @media (max-width: 991px) {
                    .category-navbar-container {
                        padding: 0 12px;
                    }
                    .nav-item-link {
                        padding: 10px 12px;
                        font-size: 13px;
                    }
                    .mega-menu-overlay {
                        height: auto;
                        padding: 24px 20px;
                        gap: 20px;
                    }
                    .mega-column {
                        padding-right: 16px;
                    }
                }
                @media (max-width: 767px) {
                    .mega-menu-overlay {
                        display: none !important;
                    }
                }
            `}</style>

            <ul className="nav-items-list" onMouseLeave={() => setHoveredCategory(null)}>
                <li className="nav-item-link" onClick={() => navigate("/")}>Home</li>
                {categories.map((cat) => (
                    <li 
                        key={cat.id} 
                        className="nav-item-link"
                        onMouseEnter={() => setHoveredCategory(cat)}
                        onClick={() => handleCategoryClick(cat)}
                    >
                        {cat.name}
                    </li>
                ))}
            </ul>

            {hoveredCategory && (() => {
                const data = getCategoryData(hoveredCategory.name);
                return (
                    <div 
                        className={`mega-menu-overlay active`}
                        style={{ 
                            backgroundImage: `url(${data.img})`,
                        }}
                        onMouseEnter={() => setHoveredCategory(hoveredCategory)}
                        onMouseLeave={() => setHoveredCategory(null)}
                    >
                        <div className="mega-column">
                            <h6>Top Brands</h6>
                            <ul>
                                {data.brands.map((brand, i) => (
                                    <li key={i} onClick={() => handleSubClick(hoveredCategory.id, hoveredCategory.name)}>{brand}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="mega-column">
                            <h6>Explore {hoveredCategory.name}</h6>
                            <ul>
                                {data.sub.map((item, i) => (
                                    <li key={i} onClick={() => handleSubClick(hoveredCategory.id, hoveredCategory.name)}>{item}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="mega-banner-box">
                            <img src={data.img} alt={hoveredCategory.name} className="mega-banner-img" />
                            <div className="mega-banner-content">
                                <h4>Premium {hoveredCategory.name}</h4>
                                <p className="mb-2 opacity-75">Exclusive auctions available now</p>
                                <button className="btn btn-light rounded-pill px-4 fw-bold" onClick={() => handleCategoryClick(hoveredCategory)}>
                                    Browse All
                                </button>
                            </div>
                        </div>
                    </div>
                );
            })()}
        </nav>
    );
};

export default CategoryNavbar;
