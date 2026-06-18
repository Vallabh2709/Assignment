import { useNavigate } from "react-router-dom";
import "../styles/userSidebar.css";

function UserSidebar({
  activeTab,
  setActiveTab,
}) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="user-sidebar">
      <div>
        <h2>Store Rating App</h2>

        <p className="user-sidebar-subtitle">
          User Panel
        </p>

        <hr className="user-sidebar-divider" />

        <button
          className="user-sidebar-link"
          onClick={() =>
            setActiveTab("stores")
          }
        >
          🏪 Store List
        </button>

        <button
          className="user-sidebar-link"
          onClick={() =>
            setActiveTab("password")
          }
        >
          🔐 Update Password
        </button>
      </div>

      <button
        onClick={logout}
        className="user-logout-btn"
      >
        🚪 Logout
      </button>
    </div>
  );
}

export default UserSidebar;