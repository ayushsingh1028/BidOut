import { useState, useEffect } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import ProductCarousel from "./ProductCarousel";

const UpdateProductForm = () => {
  const location = useLocation();
  const product = location.state;

  const [categories, setCategories] = useState([]);

  const seller_jwtToken = sessionStorage.getItem("customer-jwtToken");

  const seller = JSON.parse(sessionStorage.getItem("active-customer"));

  let navigate = useNavigate();

  const retrieveAllCategories = async () => {
    const response = await axios.get(
      "http://localhost:9090/api/category/fetch/all"
    );
    return response.data;
  };

  useEffect(() => {
    const getAllCategories = async () => {
      const resCategory = await retrieveAllCategories();
      if (resCategory) {
        setCategories(resCategory.categories);
      }
    };

    getAllCategories();
  }, []);
  const [endDate, setEndDate] = useState("");

  const [selectedImage1, setSelectImage1] = useState(null);
  const [selectedImage2, setSelectImage2] = useState(null);
  const [selectedImage3, setSelectImage3] = useState(null);

  const [updatedProduct, setUpdatedProduct] = useState({
    id: product.id,
    name: product.name,
    description: product.description,
    price: product.price,
    quantity: product.quantity,
    categoryId: product.categoryId,
    sellerId: product.sellerId,
    endDate: product.endDate,
  });

  const handleInput = (e) => {
    setUpdatedProduct({ ...updatedProduct, [e.target.name]: e.target.value });
  };

  const saveProduct = (e) => {
    e.preventDefault();
    if (seller === null) {
      toast.error("Seller Id is missing!!!", { position: "top-center" });
      return;
    }

    if (endDate !== "") {
      const updatedEndDateInMillis = new Date(endDate).getTime();
      if (isNaN(updatedEndDateInMillis)) {
        toast.error("Please select a valid expiration time.", { position: "top-center" });
        return;
      }
      
      // Allow shortening as long as it's in the future
      if (updatedEndDateInMillis < Date.now()) {
        toast.error("New expiration time must be in the future!", { position: "top-center" });
        return;
      }

      updatedProduct.endDate = updatedEndDateInMillis;
    }

    fetch("http://localhost:9090/api/product/update/detail", {
      method: "PUT",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: "Bearer " + seller_jwtToken,
      },
      body: JSON.stringify(updatedProduct),
    })
      .then((result) => result.json())
      .then((res) => {
        if (res.success) {
          toast.success(res.responseMessage, { position: "top-center" });
          setTimeout(() => navigate("/seller/product/all"), 2000);
        } else {
          toast.error(res.responseMessage || "Update failed", { position: "top-center" });
        }
      })
      .catch(() => toast.error("Server error", { position: "top-center" }));
  };

  const updateProductImage = (e) => {
    e.preventDefault();
    if (!selectedImage1 && !selectedImage2 && !selectedImage3) {
      toast.error("Please select at least one image to update", { position: "top-center" });
      return;
    }

    const formData = new FormData();
    formData.append("image1", selectedImage1);
    formData.append("image2", selectedImage2);
    formData.append("image3", selectedImage3);
    formData.append("id", product.id);

    axios
      .put("http://localhost:9090/api/product/update/image", formData, {
        headers: { Authorization: "Bearer " + seller_jwtToken },
      })
      .then((resp) => {
        if (resp.data.success) {
          toast.success(resp.data.responseMessage, { position: "top-center" });
          setTimeout(() => navigate("/seller/product/all"), 2000);
        } else {
          toast.error(resp.data.responseMessage, { position: "top-center" });
        }
      })
      .catch(() => toast.error("Image update failed", { position: "top-center" }));
  };

  const formatDateFromEpoch = (epochTime) => {
    return new Date(Number(epochTime)).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
  };

  return (
    <div className="container-fluid py-5">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;600&display=swap');
        
        .heading-font { font-family: 'Playfair Display', serif; }
        .premium-form-card {
          border: none;
          border-radius: 1.5rem;
          background: #ffffff;
          overflow: hidden;
        }
        .premium-form-header {
          background: linear-gradient(135deg, #1c2833 0%, #2c3e50 100%);
          padding: 2.5rem;
        }
        .form-section {
          background: #f8faff;
          border-radius: 1rem;
          padding: 1.5rem;
          border: 1px solid #edf2f7;
        }
        .form-label-premium {
          font-weight: 600;
          color: #2d3748;
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
          display: block;
        }
        .form-control-premium {
          border-radius: 0.75rem;
          padding: 0.75rem 1rem;
          border: 1px solid #e2e8f0;
          transition: all 0.2s;
        }
        .form-control-premium:focus {
          border-color: #3182ce;
          box-shadow: 0 0 0 3px rgba(49, 130, 206, 0.1);
        }
        .btn-premium-submit {
          background: #2c3e50;
          color: white;
          padding: 0.8rem 2rem;
          border-radius: 0.75rem;
          font-weight: 600;
          border: none;
          transition: all 0.3s;
        }
        .btn-premium-submit:hover {
          background: #1a252f;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        .image-upload-section {
          background: #fff;
          border-radius: 1rem;
          padding: 1.5rem;
          border: 2px dashed #e2e8f0;
        }
        .current-date-badge {
          background: rgba(231, 76, 60, 0.1);
          color: #e74c3c;
          padding: 0.4rem 1rem;
          border-radius: 2rem;
          font-weight: 700;
          font-size: 0.85rem;
        }
      `}</style>

      <div className="d-flex justify-content-center">
        <div className="card premium-form-card shadow-lg" style={{ width: "75rem" }}>
          <div className="premium-form-header text-center">
            <h2 className="heading-font text-white m-0">Update Auction Listing</h2>
            <p className="text-white-50 mt-2 mb-0">Modify your product details or extend the bidding timeline.</p>
          </div>

          <div className="card-body p-4 p-lg-5">
            <div className="text-center mb-5">
              <span className="current-date-badge">
                <i className="far fa-clock me-2"></i>
                Current Expiry: {formatDateFromEpoch(product.endDate)}
              </span>
            </div>

            <div className="row g-5">
              {/* Left Column: Details */}
              <div className="col-lg-7">
                <form onSubmit={saveProduct}>
                  <div className="form-section">
                    <h5 className="heading-font mb-4">Product Details</h5>
                    <div className="row g-4">
                      <div className="col-12">
                        <label className="form-label-premium">Product Title</label>
                        <input type="text" className="form-control form-control-premium" name="name" value={updatedProduct.name} onChange={handleInput} required />
                      </div>
                      
                      <div className="col-md-6">
                        <label className="form-label-premium">Category</label>
                        <select name="categoryId" className="form-control form-control-premium" onChange={handleInput} value={updatedProduct.categoryId}>
                          <option value="">Select Category</option>
                          {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                        </select>
                      </div>

                      <div className="col-md-6">
                        <label className="form-label-premium">Quantity</label>
                        <input type="number" className="form-control form-control-premium" name="quantity" value={updatedProduct.quantity} onChange={handleInput} required />
                      </div>

                      <div className="col-12">
                        <label className="form-label-premium">Product Description</label>
                        <textarea className="form-control form-control-premium" name="description" rows="4" value={updatedProduct.description} onChange={handleInput} required />
                      </div>

                      <div className="col-12">
                        <label className="form-label-premium">New Expiry Time (Optional)</label>
                        <input type="datetime-local" className="form-control form-control-premium" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                        <small className="text-muted">Leave empty to keep the current expiration date.</small>
                      </div>

                      <div className="col-12 pt-3">
                        <button type="submit" className="btn btn-premium-submit w-100">Save Product Changes</button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>

              {/* Right Column: Images */}
              <div className="col-lg-5">
                 <div className="card border-0 bg-light rounded-4 p-4">
                    <h5 className="heading-font mb-4">Product Visuals</h5>
                    <form onSubmit={updateProductImage}>
                      <div className="image-upload-section mb-4">
                        <div className="mb-3 text-center">
                           <ProductCarousel item={{ image1: product.image1, image2: product.image2, image3: product.image3 }} />
                        </div>
                        
                        <div className="mb-3">
                          <label className="form-label-premium">Update Primary Image</label>
                          <input type="file" className="form-control" onChange={(e) => setSelectImage1(e.target.files[0])} />
                        </div>
                        <div className="mb-3">
                          <label className="form-label-premium">Update Second Image</label>
                          <input type="file" className="form-control" onChange={(e) => setSelectImage2(e.target.files[0])} />
                        </div>
                        <div className="mb-3">
                          <label className="form-label-premium">Update Third Image</label>
                          <input type="file" className="form-control" onChange={(e) => setSelectImage3(e.target.files[0])} />
                        </div>
                      </div>
                      <button type="submit" className="btn btn-outline-dark w-100 fw-bold py-2 rounded-3">
                        Apply Image Updates
                      </button>
                    </form>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default UpdateProductForm;

