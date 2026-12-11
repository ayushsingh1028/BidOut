import { useNavigate } from "react-router-dom";
import carouselLuxury from "../images/carousel_luxury_simple.png";
import carouselLive from "../images/carousel_live_simple.png";
import carouselClearance from "../images/carousel_clearance_simple.png";

const Carousel = () => {
  const navigate = useNavigate();

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div
      id="carouselExampleCaptions"
      className="carousel slide"
      data-bs-ride="carousel"
      data-bs-interval="4000"
    >
      <style>{`
        .carousel-item {
          height: 450px;
          background: #fdfdfd;
        }
        
        .carousel-item img {
          height: 100%;
          width: 100%;
          object-fit: cover;
          cursor: pointer;
          transition: transform 1.5s cubic-bezier(0.165, 0.84, 0.44, 1);
        }
        
        .carousel-item img:hover {
          transform: scale(1.03);
        }
        
        .carousel-indicators {
          bottom: 25px;
        }
        
        .carousel-indicators button {
          width: 30px;
          height: 2px;
          margin: 0 4px;
          background-color: #2c3e50;
          opacity: 0.3;
          border: none;
        }
        
        .carousel-indicators button.active {
          opacity: 1;
          width: 50px;
        }

        @media (max-width: 768px) {
          .carousel-item { height: 250px; }
        }
      `}</style>

      <div className="carousel-indicators">
        <button
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide-to="0"
          className="active"
          aria-current="true"
        ></button>
        <button
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide-to="1"
        ></button>
        <button
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide-to="2"
        ></button>
      </div>

      <div className="carousel-inner">
        <div className="carousel-item active" onClick={() => navigate("/products")}>
          <img src={carouselLuxury} className="d-block w-100" alt="Luxury" />
        </div>
        <div className="carousel-item" onClick={() => scrollToSection("live-auctions-section")}>
          <img src={carouselLive} className="d-block w-100" alt="Live" />
        </div>
        <div className="carousel-item" onClick={() => scrollToSection("clearance-section")}>
          <img src={carouselClearance} className="d-block w-100" alt="Special Deals" />
        </div>
      </div>

      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExampleCaptions"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExampleCaptions"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
};

export default Carousel;