import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ProfilePage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:5000/api/auth/profile", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        if (!response.ok) {
          throw new Error("Failed to fetch user profile");
        }

        const data = await response.json();
        setUser(data.user);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleDashboardClick = () => {
    navigate("/dashboard");
  };

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: "100vh" }}
      >
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">User Profile</h2>
      {user ? (
        <div className="card shadow-sm hover-shadow">
          <img
            src={
              "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.AbGafkazjc_S1pZPh0B9cQHaIm%3Fpid%3DApi&f=1&ipt=b6bb831c5da77d5c9e18adeefec4588c627d7cc52d779c7f4c90ab8eebb1c2ca&ipo=images"
            }
            className="card-img-top rounded-circle mx-auto mt-3"
            alt="Profile"
            style={{ width: "150px", height: "150px" }}
          />
          <div className="card-body text-center">
            <h5 className="card-title">{user.name}</h5>
            <span className="badge bg-primary mb-2">{user.role}</span>
            <p className="card-text">
              <strong>Username:</strong> {user.username}
            </p>
            <p className="card-text">
              <strong>Email:</strong> {user.email}
            </p>

            {user.role === "admin" && (
              <button
                className="btn btn-success mb-3"
                onClick={handleDashboardClick}
              >
                Go to Dashboard
              </button>
            )}

            <br />
            <button className="btn btn-danger" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      ) : (
        <p className="text-center">No user data available.</p>
      )}
    </div>
  );
}

export default ProfilePage;
