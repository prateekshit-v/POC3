import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const onProductClick = (productId) => {
    navigate(`/products/${productId}`);
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      const token = localStorage.getItem("token");

      try {
        const response = await fetch(
          "http://localhost:5000/api/auth/dashboard",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (data.success) {
          setDashboardData(data);
        } else {
          console.error("Failed to fetch dashboard data:", data.message);
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="container text-center mt-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-2">Loading dashboard...</p>
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div className="container text-center mt-5">
        <div className="alert alert-danger" role="alert">
          Failed to load dashboard data.
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h1 className="mb-4">Admin Dashboard</h1>

      {/* Stats */}
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="card text-white bg-info mb-3">
            <div className="card-body">
              <h5 className="card-title">Active Users (Last 30 Days)</h5>
              <p className="card-text display-6">
                {dashboardData.activeUsersCount}
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card text-white bg-success mb-3">
            <div className="card-body">
              <h5 className="card-title">Total Sales This Week</h5>
              <p className="card-text display-6">
                ${dashboardData.totalSalesThisWeek.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Top Selling Products */}
      <div className="card">
        <div className="card-header bg-primary text-white">
          Top Selling Products
        </div>
        <ul className="list-group list-group-flush">
          {dashboardData.topSellingProducts &&
          dashboardData.topSellingProducts.length === 0 ? (
            <li className="list-group-item text-muted">
              No sales data available.
            </li>
          ) : (
            dashboardData.topSellingProducts &&
            dashboardData.topSellingProducts.map((product, index) => (
              <li className="list-group-item" key={index}>
                <div className="d-flex justify-content-between align-items-center">
                  <span
                    style={{ cursor: "pointer" }}
                    onClick={() => onProductClick(product._id)}
                  >
                    <strong>{product.name}</strong> (Qty:{" "}
                    {product.totalQuantity})
                  </span>
                  <span className="badge bg-secondary">${product.price}</span>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

export default Dashboard;
