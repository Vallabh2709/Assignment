import { useNavigate } from "react-router-dom";
import "../styles/adminSidebar.css";

function AdminSidebar({
  activeTab,
  setActiveTab,
}) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="admin-sidebar">
      <div>
        <div className="admin-logo">
          Store Rating App
        </div>

        <div className="admin-subtitle">
          Admin Panel
        </div>

        <div className="admin-menu">

          <button
            className={`admin-link ${
              activeTab === "dashboard"
                ? "active"
                : ""
            }`}
            onClick={() =>
              setActiveTab(
                "dashboard"
              )
            }
          >
            📊 Dashboard
          </button>

          <button
            className={`admin-link ${
              activeTab === "users"
                ? "active"
                : ""
            }`}
            onClick={() =>
              setActiveTab(
                "users"
              )
            }
          >
            👥 Users
          </button>

          <button
            className={`admin-link ${
              activeTab === "stores"
                ? "active"
                : ""
            }`}
            onClick={() =>
              setActiveTab(
                "stores"
              )
            }
          >
            🏪 Stores
          </button>

        </div>
      </div>

      <button
        className="logout-btn"
        onClick={logout}
      >
        🚪 Logout
      </button>
    </div>
  );
}

export default AdminSidebar;