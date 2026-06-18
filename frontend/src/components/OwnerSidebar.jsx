import { useNavigate } from "react-router-dom";
import "../styles/sidebar.css";

function OwnerSidebar({
  activeTab,
  setActiveTab,
}) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="sidebar">
      <div>
        <h2>🏪 Store Owner</h2>

        <p className="sidebar-subtitle">
          Manage Your Store
        </p>

        <hr className="sidebar-divider" />

        <button
          className={
            activeTab === "dashboard"
              ? "sidebar-btn active"
              : "sidebar-btn"
          }
          onClick={() =>
            setActiveTab("dashboard")
          }
        >
          📊 Dashboard
        </button>

        <button
          className={
            activeTab === "password"
              ? "sidebar-btn active"
              : "sidebar-btn"
          }
          onClick={() =>
            setActiveTab("password")
          }
        >
          🔐 Update Password
        </button>
      </div>

      <button
        onClick={logout}
        className="logout-btn"
      >
        🚪 Logout
      </button>
    </div>
  );
}

export default OwnerSidebar;