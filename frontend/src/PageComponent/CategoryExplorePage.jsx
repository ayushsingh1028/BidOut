import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import ProductCard from "../ProductComponent/ProductCard";
import Footer from "../NavbarComponent/Footer";

const CategoryExplorePage = () => {
    const { categoryId, categoryName } = useParams();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const [liveProducts, setLiveProducts] = useState([]);
    const [upcomingProducts, setUpcomingProducts] = useState([]);

    const dummyData = {
        "Mobile": [
            { id: "dm1", isDemo: true, name: "iPhone 15 Pro Max", price: 119900, description: "Latest Apple flagship with Titanium design.", image1: "https://images.unsplash.com/photo-1695048133142-1a20484d25fa?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 20 },
            { id: "dm2", isDemo: true, name: "Samsung S24 Ultra", price: 124999, description: "Powerful AI features and 200MP camera.", image1: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 30 },
            { id: "dm3", isDemo: true, name: "Google Pixel 8 Pro", price: 93999, description: "The best of Google AI in a phone.", image1: "https://images.unsplash.com/photo-1696429175928-793a1cdef1d3?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 15 },
            { id: "dm4", isDemo: true, name: "OnePlus 12", price: 69999, description: "Fastest charging premium smartphone.", image1: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 12 },
            { id: "dm5", isDemo: true, name: "Sony Xperia 1 V", price: 105000, description: "Professional grade mobile cinematography.", image1: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 25 },
            { id: "dm6", isDemo: true, name: "Nothing Phone (2)", price: 44999, description: "Unique Glyph interface and premium design.", image1: "https://images.unsplash.com/photo-1678911820864-e2c567c655d7?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 18 },
            { id: "dm7", isDemo: true, name: "Asus ROG Phone 8", price: 94999, description: "The ultimate mobile gaming powerhouse.", image1: "https://images.unsplash.com/photo-1551645120-d70bfe84c826?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 22 },
            { id: "dm8", isDemo: true, name: "Xiaomi 14 Ultra", price: 99999, description: "Leica powered camera technology.", image1: "https://images.unsplash.com/photo-1505156868547-9b49f4df4e04?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 35 },
            { id: "dm9", isDemo: true, name: "Motorola Razr 40 Ultra", price: 89999, description: "Iconic foldable with largest cover display.", image1: "https://images.unsplash.com/photo-1582803824122-f47012015fae?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 40 },
            { id: "dm10", isDemo: true, name: "Vivo X100 Pro", price: 89999, description: "Extreme telephoto photography.", image1: "https://images.unsplash.com/photo-1533228891704-94ec2ac32624?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 14 }
        ],
        "Fashion & Lifestyle": [
            { id: "df1", isDemo: true, name: "Ralph Lauren Classic Shirt", price: 4500, description: "Premium cotton button-down shirt.", image1: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 12 },
            { id: "df2", isDemo: true, name: "Gucci Leather Belt", price: 32000, description: "Authentic luxury leather belt.", image1: "https://images.unsplash.com/photo-1614165939092-45194816cde1?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 25 },
            { id: "df3", isDemo: true, name: "Nike Air Jordan 1", price: 15999, description: "Classic high-top sneakers.", image1: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 10 },
            { id: "df4", isDemo: true, name: "Rolex Oyster Perpetual", price: 590000, description: "Luxury Swiss timepiece.", image1: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 40 },
            { id: "df5", isDemo: true, name: "Ray-Ban Aviator Classic", price: 12500, description: "Timeless eyewear style.", image1: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 15 },
            { id: "df6", isDemo: true, name: "Louis Vuitton Carryall", price: 185000, description: "Iconic luxury travel bag.", image1: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 30 },
            { id: "df7", isDemo: true, name: "Prada Wool Coat", price: 145000, description: "Elegant winter essential.", image1: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 22 },
            { id: "df8", isDemo: true, name: "Hermès Silk Scarf", price: 42000, description: "Hand-printed luxury silk accessory.", image1: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 45 },
            { id: "df9", isDemo: true, name: "Burberry Trench Coat", price: 110000, description: "Traditional British luxury outerwear.", image1: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 28 },
            { id: "df10", isDemo: true, name: "Cartier Love Bracelet", price: 620000, description: "Symbol of eternal love in gold.", image1: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 60 }
        ],
        "Laptop": [
            { id: "dl1", isDemo: true, name: "MacBook Air M3", price: 114900, description: "Supercharged by M3 chip.", image1: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 15 },
            { id: "dl2", isDemo: true, name: "Razer Blade 16", price: 289999, description: "Ultimate gaming laptop.", image1: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 22 },
            { id: "dl3", isDemo: true, name: "Dell XPS 17", price: 210000, description: "The premier creator laptop.", image1: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 18 },
            { id: "dl4", isDemo: true, name: "Lenovo ThinkPad X1 Carbon", price: 185000, description: "Business professional standard.", image1: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 25 },
            { id: "dl5", isDemo: true, name: "ASUS Zenbook Duo", price: 224000, description: "Dual-screen innovation.", image1: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 14 },
            { id: "dl6", isDemo: true, name: "HP Spectre x360", price: 155000, description: "Luxury 2-in-1 convertible.", image1: "https://images.unsplash.com/photo-1544244015-0cd4b3ffc6b0?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 20 },
            { id: "dl7", isDemo: true, name: "Microsoft Surface Laptop 5", price: 135000, description: "Elegant and powerful compute.", image1: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 30 },
            { id: "dl8", isDemo: true, name: "Alienware m18", price: 355000, description: "Desktop replacement gaming.", image1: "https://images.unsplash.com/photo-1510511459019-5dee997d7db4?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 10 },
            { id: "dl9", isDemo: true, name: "Acer Predator Helios", price: 145000, description: "High performance value gaming.", image1: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 12 },
            { id: "dl10", isDemo: true, name: "Samsung Galaxy Book3 Ultra", price: 195000, description: "Ultimate Pro power on-the-go.", image1: "https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 24 }
        ],
        "Home & Kitchen": [
            { id: "dh1", isDemo: true, name: "Breville Barista Pro", price: 68000, description: "Professional Grade Espresso Machine.", image1: "https://picsum.photos/seed/coffee/600/400", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 20 },
            { id: "dh2", isDemo: true, name: "KitchenAid Mixer", price: 42000, description: "Iconic stand mixer for bakers.", image1: "https://picsum.photos/seed/mixer/600/400", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 15 },
            { id: "dh3", isDemo: true, name: "Dyson V15 Detect", price: 65000, description: "Powerful cordless vacuum.", image1: "https://picsum.photos/seed/dyson/600/400", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 10 },
            { id: "dh4", isDemo: true, name: "Philips Air Fryer XXL", price: 18500, description: "Healther frying with star technology.", image1: "https://picsum.photos/seed/fryer/600/400", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 5 },
            { id: "dh5", isDemo: true, name: "Le Creuset Dutch Oven", price: 32000, description: "Signature enameled cast iron.", image1: "https://picsum.photos/seed/oven/600/400", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 30 },
            { id: "dh6", isDemo: true, name: "Nespresso Lattissima", price: 29900, description: "One-touch cappuccino machine.", image1: "https://picsum.photos/seed/nespresso/600/400", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 15 },
            { id: "dh7", isDemo: true, name: "Ninja Foodi Deluxe", price: 24500, description: "Pressure cooker and air fryer.", image1: "https://picsum.photos/seed/ninja/600/400", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 25 },
            { id: "dh8", isDemo: true, name: "Vitamix A3500", price: 72000, description: "Professional grade power blender.", image1: "https://picsum.photos/seed/vitamix/600/400", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 30 },
            { id: "dh9", isDemo: true, name: "Roomba s9+", price: 85000, description: "Smartest self-emptying robot.", image1: "https://picsum.photos/seed/roomba/600/400", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 10 },
            { id: "dh10", isDemo: true, name: "Instant Pot Duo", price: 12500, description: "Classic 7-in-1 multi-cooker.", image1: "https://picsum.photos/seed/instantpot/600/400", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 5 }
        ],
        "Art & Collectibles": [
            { id: "dart1", isDemo: true, name: "Abstract Canvas Art", price: 85000, description: "Original contemporary oil painting.", image1: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 20 },
            { id: "dart2", isDemo: true, name: "First Edition Comic", price: 120000, description: "Rare 1970s Marvel collectible.", image1: "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 50 },
            { id: "dart3", isDemo: true, name: "Classic Roman Statue", price: 250000, description: "Hand-carved marble replica.", image1: "https://images.unsplash.com/photo-1554188248-986adbb73be4?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 100 },
            { id: "dart4", isDemo: true, name: "Vintage Film Camera", price: 45000, description: "Leica M3 collector edition.", image1: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 15 },
            { id: "dart5", isDemo: true, name: "Ancient Bronze Mirror", price: 550000, description: "Authentic museum grade artifact.", image1: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 120 },
            { id: "dart6", isDemo: true, name: "Pop Art Poster", price: 12500, description: "Limited edition Andy Warhol style.", image1: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 10 },
            { id: "dart7", isDemo: true, name: "Rare Pokemon Card", price: 850000, description: "PSA 10 Charizard collectible.", image1: "https://images.unsplash.com/photo-1613771404721-1f92d799e49f?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 200 },
            { id: "dart8", isDemo: true, name: "Victorian Pocket Watch", price: 35000, description: "Engraved gold heritage timepiece.", image1: "https://images.unsplash.com/photo-1509048191080-d2984bad6ad5?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 45 },
            { id: "dart9", isDemo: true, name: "Ink Wash Painting", price: 95000, description: "Traditional Zen brushwork.", image1: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 30 },
            { id: "dart10", isDemo: true, name: "Signed Sports Jersey", price: 42000, description: "Authentic signed Michael Jordan kit.", image1: "https://images.unsplash.com/photo-1518002171953-a080ee81be46?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 25 }
        ],
        "Sports & Fitness": [
            { id: "ds1", isDemo: true, name: "Peloton Bike+", price: 185000, description: "Ultimate home cycling experience.", image1: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 15 },
            { id: "ds2", isDemo: true, name: "Hydrow Rower", price: 215000, description: "Full-body immersive rowing.", image1: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 20 },
            { id: "ds3", isDemo: true, name: "Mirror Home Gym", price: 125000, description: "Invisible smart home workouts.", image1: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 10 },
            { id: "ds4", isDemo: true, name: "Wilson Pro Staff", price: 22000, description: "Professional tennis performance.", image1: "https://images.unsplash.com/photo-1595435066342-834c8983930b?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 5 },
            { id: "ds5", isDemo: true, name: "Garmin Fenix 7X", price: 85000, description: "Multi-sport adventure watch.", image1: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 25 },
            { id: "ds6", isDemo: true, name: "Theragun Pro", price: 42000, description: "Deep muscle massage recovery.", image1: "https://images.unsplash.com/photo-1591117207239-7ad59a0a79b9?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 12 },
            { id: "ds7", isDemo: true, name: "Taylormade Stealth 2", price: 55000, description: "Carbon-face golf driver tech.", image1: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 30 },
            { id: "ds8", isDemo: true, name: "Babolat Pure Drive", price: 18500, description: "The iconic power racket.", image1: "https://images.unsplash.com/photo-1617083281297-af320c1ecbc2?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 8 },
            { id: "ds9", isDemo: true, name: "NordicTrack Treadmill", price: 245000, description: "Luxury deck for serious runners.", image1: "https://images.unsplash.com/photo-1578648066318-774435607629?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 18 },
            { id: "ds10", isDemo: true, name: "Kettlebell Kings Pro", price: 12500, description: "Precision cast iron heavy training.", image1: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 40 }
        ],
        "Books & Stationery": [
            { id: "dbs1", isDemo: true, name: "Antique Book Collection", price: 75000, description: "Rare leather-bound classic editions.", image1: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 25 },
            { id: "dbs2", isDemo: true, name: "Montblanc Meisterstück", price: 62000, description: "The definitive luxury fountain pen.", image1: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 10 },
            { id: "dbs3", isDemo: true, name: "Moleskine Limited Set", price: 8500, description: "Custom engraved executive notebooks.", image1: "https://images.unsplash.com/photo-1544816153-0973059446d6?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 5 },
            { id: "dbs4", isDemo: true, name: "Leather Library Chair", price: 45000, description: "Classic wingback for readers.", image1: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 30 },
            { id: "dbs5", isDemo: true, name: "First Print 1984", price: 215000, description: "Pristine George Orwell collection.", image1: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 60 },
            { id: "dbs6", isDemo: true, name: "Visconti Divina Pen", price: 89000, description: "Handcrafted Italian writing art.", image1: "https://images.unsplash.com/photo-1511376777868-611b54f68947?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 15 },
            { id: "dbs7", isDemo: true, name: "Handmade Oak Desk", price: 125000, description: "Artisan woodwork desk setup.", image1: "https://images.unsplash.com/photo-1524143878510-e3b8d6312402?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 20 },
            { id: "dbs8", isDemo: true, name: "Signed Stephen King", price: 4500, description: "First edition signed 'The Shining'.", image1: "https://images.unsplash.com/photo-1516414447565-b14be0adf13e?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 50 },
            { id: "dbs9", isDemo: true, name: "Smythson Stationery", price: 14500, description: "Bond Street luxury paper set.", image1: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 12 },
            { id: "dbs10", isDemo: true, name: "Classic Typewriter", price: 32000, description: "Restored 1950s Royal Quiet De Luxe.", image1: "https://images.unsplash.com/photo-1519311965067-36d3e5f33d39?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 25 }
        ],
        "Industrial & Tools": [
            { id: "dit1", isDemo: true, name: "Caterpillar Excavator", price: 8500000, description: "Heavy duty construction machinery.", image1: "https://images.unsplash.com/photo-1579412691511-df404c0dfeba?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 100 },
            { id: "dit2", isDemo: true, name: "CNC Plasma Cutter", price: 450000, description: "Precision metal fabrication system.", image1: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 30 },
            { id: "dit3", isDemo: true, name: "Surgical Robot Arm", price: 12000000, description: "Advanced medical precision tool.", image1: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 150 },
            { id: "dit4", isDemo: true, name: "Solar Power Inverter", price: 125000, description: "Industrial grade energy conversion.", image1: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 15 },
            { id: "dit5", isDemo: true, name: "3D Concrete Printer", price: 4500000, description: "Automated building construction.", image1: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 45 },
            { id: "dit6", isDemo: true, name: "Hydraulic Press 50T", price: 215000, description: "Heavy duty metal forming press.", image1: "https://images.unsplash.com/photo-1504148455328-4972fbb2d5fc?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 20 },
            { id: "dit7", isDemo: true, name: "Hilti Rotary Hammer", price: 62000, description: "Extreme concrete drilling power.", image1: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 25 },
            { id: "dit8", isDemo: true, name: "Honda Generator 2200i", price: 95000, description: "Reliable portable clean power.", image1: "https://images.unsplash.com/photo-1623910629738-f938b8d4e929?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 40 },
            { id: "dit9", isDemo: true, name: "Snap-on Wrench Set", price: 55000, description: "Lifetime warranty luxury tools.", image1: "https://images.unsplash.com/photo-1581092162384-8987c17b492a?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 10 },
            { id: "dit10", isDemo: true, name: "Industrial Pipe Bender", price: 110000, description: "Heavy duty hydraulic performance.", image1: "https://images.unsplash.com/photo-1540325442568-18566914619b?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 35 }
        ],
        "Electronics & Gadgets": [
            { id: "deg1", isDemo: true, name: "DJI Mavic 3 Pro", price: 215000, description: "Expert level photography drone.", image1: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 20 },
            { id: "deg2", isDemo: true, name: "Sony WH-1000XM5", price: 29900, description: "Industry leading noise cancellation.", image1: "https://images.unsplash.com/photo-1618366712277-728edddf491c?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 15 },
            { id: "deg3", isDemo: true, name: "Apple Vision Pro", price: 350000, description: "Revolutionary spatial computer.", image1: "https://images.unsplash.com/photo-1678122390715-f5bad2b17f41?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 60 },
            { id: "deg4", isDemo: true, name: "Samsung Odyssey G9", price: 145000, description: "Ultrawide 49-inch curved gaming monitor.", image1: "https://images.unsplash.com/photo-1547119957-637f8679db1e?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 25 },
            { id: "deg5", isDemo: true, name: "PlayStation 5 Pro", price: 69900, description: "Enhanced AI-powered gaming console.", image1: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 40 },
            { id: "deg6", isDemo: true, name: "Apple Watch Ultra 2", price: 89900, description: "The most rugged Apple Watch.", image1: "https://images.unsplash.com/photo-1544117518-30dd0572093e?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 12 },
            { id: "deg7", isDemo: true, name: "Sonos Era 300", price: 54900, description: "Immersive spatial audio speaker.", image1: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 18 },
            { id: "deg8", isDemo: true, name: "Canon EOS R5", price: 325000, description: "Pro mirrorless camera performance.", image1: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 30 },
            { id: "deg9", isDemo: true, name: "Keychron Q1 Max", price: 18500, description: "Custom mechanical typing luxury.", image1: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 10 },
            { id: "deg10", isDemo: true, name: "Elgato Stream Deck XL", price: 22500, description: "The ultimate studio controller.", image1: "https://images.unsplash.com/photo-1593113598332-cd59c5ba2f90?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 22 }
        ],
        "Beauty and personal Care": [
            { id: "db1", isDemo: true, name: "Dyson Airwrap", price: 45000, description: "Multi-styler for ultimate hair health.", image1: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 25 },
            { id: "db2", isDemo: true, name: "La Mer Moisturizing Cream", price: 35000, description: "The legendary luxury face cream.", image1: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 40 },
            { id: "db3", isDemo: true, name: "GHD Platinum+ Styler", price: 22000, description: "Smart straightener for all hair types.", image1: "https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 15 },
            { id: "db4", isDemo: true, name: "Oral-B iO Series 10", price: 29500, description: "AI powered dental health tool.", image1: "https://images.unsplash.com/photo-1559925393-8be0ec4167aa?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 10 },
            { id: "db5", isDemo: true, name: "Chanel No5 Parfum", price: 18500, description: "The world's most iconic fragrance.", image1: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 60 },
            { id: "db6", isDemo: true, name: "Foreo Luna 4 Plus", price: 32000, description: "Anti-ageing facial cleansing tech.", image1: "https://images.unsplash.com/photo-1519735810576-a71493bc2221?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 30 },
            { id: "db7", isDemo: true, name: "Luxury Skincare Set", price: 85000, description: "Complete anti-ageing gold treatment.", image1: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 45 },
            { id: "db8", isDemo: true, name: "Silk Sleeping Mask", price: 4500, description: "100% pure mulberry silk mask.", image1: "https://images.unsplash.com/photo-1563804862804-0322c34c76b9?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 5 },
            { id: "db9", isDemo: true, name: "Professional Barber Kit", price: 12500, description: "Precision clipping and beard grooming.", image1: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 20 },
            { id: "db10", isDemo: true, name: "Estée Lauder Night Repair", price: 10500, description: "Next generation recovery complex.", image1: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=600", category: { id: categoryId, name: categoryName }, endDate: new Date().getTime() + 86400000 * 35 }
        ]
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const response = await axios.get(
                    `http://localhost:9090/api/product/fetch/category-wise?categoryId=${categoryId}`
                );
                
                const apiProducts = response.data.products || [];
                
                // Filter backend products by status
                const activeItems = apiProducts.filter(p => p.status === 'Available');
                const upcomingItems = apiProducts.filter(p => p.status === 'Upcoming');
                
                setLiveProducts(activeItems);
                
                // Merge backend upcoming items with dummy data
                const dummyItems = dummyData[categoryName] || [];
                setUpcomingProducts([...upcomingItems, ...dummyItems]);
                
            } catch (error) {
                console.error("Error fetching category data:", error);
                setUpcomingProducts(dummyData[categoryName] || []);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
        window.scrollTo(0, 0);
    }, [categoryId, categoryName]);

    return (
        <div className="category-explore-container">
            <style>{`
                .category-explore-header {
                    background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
                    padding: 80px 0;
                    color: #fff;
                    margin-bottom: 50px;
                    text-align: center;
                    position: relative;
                }
                .back-btn {
                    position: absolute;
                    top: 40px;
                    left: 5%;
                    background: rgba(255, 255, 255, 0.1);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    color: #fff;
                    padding: 10px 24px;
                    border-radius: 50px;
                    font-weight: 600;
                    font-size: 0.9rem;
                    cursor: pointer;
                    backdrop-filter: blur(8px);
                    transition: all 0.3s ease;
                    z-index: 10;
                    display: flex;
                    align-items: center;
                }
                .back-btn:hover {
                    background: #fff;
                    color: #0f172a;
                    transform: translateX(-5px);
                    box-shadow: 0 10px 20px rgba(0,0,0,0.2);
                }
                .cat-title {
                    font-family: 'Playfair Display', serif;
                    font-size: 3.5rem;
                    font-weight: 800;
                    margin-top: 15px;
                }
                .section-label {
                    font-size: 1.2rem;
                    font-weight: 700;
                    color: #1e293b;
                    margin-bottom: 30px;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }
                .section-label::after {
                    content: "";
                    height: 2px;
                    flex-grow: 1;
                    background: #e2e8f0;
                }
                .live-badge {
                    background: #ef4444;
                    color: #fff;
                    padding: 4px 12px;
                    border-radius: 4px;
                    font-size: 0.75rem;
                    animation: pulse 2s infinite;
                }
                @keyframes pulse {
                    0% { opacity: 1; }
                    50% { opacity: 0.6; }
                    100% { opacity: 1; }
                }
                .coming-soon-badge {
                    position: absolute;
                    top: 15px;
                    left: 15px;
                    background: rgba(15, 23, 42, 0.9);
                    color: #fff;
                    padding: 5px 15px;
                    border-radius: 4px;
                    font-weight: 700;
                    font-size: 0.7rem;
                    z-index: 15;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                    letter-spacing: 1.5px;
                    border-left: 3px solid #3b82f6;
                    text-transform: uppercase;
                }
                .demo-card-wrapper {
                    position: relative;
                    height: 100%;
                    cursor: not-allowed;
                    transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                }
                .demo-card-wrapper:hover {
                    transform: translateY(-5px);
                }
                .demo-card-wrapper::after {
                    content: "";
                    position: absolute;
                    inset: 0;
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(2px) saturate(1.5);
                    z-index: 10;
                    border-radius: 16px;
                    transition: all 0.3s ease;
                }
                .demo-card-wrapper:hover::after {
                    background: rgba(255,255,255,0.2);
                }
                .locked-label {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    z-index: 20;
                    background: rgba(0,0,0,0.8);
                    color: #fff;
                    padding: 10px 20px;
                    border-radius: 50px;
                    font-weight: 600;
                    font-size: 0.85rem;
                    white-space: nowrap;
                    pointer-events: none;
                }
                .premium-card-lift {
                    transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
                }
                .premium-card-lift:hover {
                    transform: translateY(-12px);
                }
            `}</style>
            
            <header className="category-explore-header">
                <button className="back-btn" onClick={() => navigate("/")}>
                    <i className="fas fa-arrow-left me-2"></i> Back
                </button>
                <div className="container">
                    <span className="cat-breadcrumb">Auction Hub / {categoryName}</span>
                    <h1 className="cat-title">{categoryName}</h1>
                </div>
            </header>

            <div className="container-fluid px-5 mt-4 mb-5 pb-5">
                {/* Live Auctions Section */}
                {liveProducts.length > 0 && (
                    <div className="mb-5 py-4 mx-4">
                        <h2 className="section-label mb-5 px-3">
                            <span className="live-badge">LIVE NOW</span> 
                            <span style={{marginLeft: '20px', color: '#101828', fontWeight: '800', fontSize: '1.8rem'}}>Real-Time Auctions</span>
                        </h2>
                        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-2 row-cols-xl-3 g-5 px-3">
                            {liveProducts.map((item) => (
                                <div className="col" key={item.id}>
                                    <div className="premium-card-lift">
                                        <ProductCard item={item} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Coming Soon Section */}
                {upcomingProducts.length > 0 && (
                    <div className="pt-5 mx-4">
                        <h2 className="section-label mb-5 px-3">
                            <i className="fas fa-calendar-check text-muted" style={{fontSize: '1.6rem'}}></i> 
                            <span style={{marginLeft: '20px', color: '#475467', fontWeight: '700', fontSize: '1.8rem'}}>Upcoming Premium Listings</span>
                        </h2>
                        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-2 row-cols-xl-3 g-5 px-3">
                            {upcomingProducts.map((item) => (
                                <div className="col" key={item.id}>
                                    <div className="demo-card-wrapper" onClick={() => alert("This high-end item is being prepared for auction. Check back soon!")}>
                                        <div className="coming-soon-badge">
                                            COMING SOON
                                        </div>
                                        <div className="premium-card-lift">
                                            <ProductCard item={item} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {!loading && liveProducts.length === 0 && upcomingProducts.length === 0 && (
                    <div className="text-center py-5">
                        <h3>No Products Found</h3>
                        <p>We are currently updating our inventory for {categoryName}. Check back soon!</p>
                    </div>
                )}
            </div>

            <Footer />
        </div>
    );
};

export default CategoryExplorePage;
