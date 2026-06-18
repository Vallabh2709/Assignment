import { useEffect, useState } from "react";
import { getDashboardData } from "../../api/adminApi";
import "../../styles/dashboard.css";
import "../../styles/adminSidebar.css";
import AdminSidebar from "../../components/AdminSidebar";

import Users from "./Users";
import Stores from "./Stores";

function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0,
  });

  const [loading, setLoading] =
    useState(true);

  const [activeTab, setActiveTab] =
    useState("dashboard");

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard =
    async () => {
      try {
        const response =
          await getDashboardData();

        setStats(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

  if (loading) {
    return (
      <h2>
        Loading Dashboard...
      </h2>
    );
  }

  return (
    <div
      style={{
        display: "flex",
      }}
    >
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={
          setActiveTab
        }
      />

      <div className="admin-content">

        {activeTab ===
          "dashboard" && (
          <>
            <h1
              style={{
                fontSize:
                  "36px",
                color:
                  "#1e293b",
                marginBottom:
                  "10px",
              }}
            >
              Dashboard
            </h1>

            <p
              style={{
                color:
                  "#64748b",
                marginBottom:
                  "30px",
              }}
            >
              Welcome
              back,
              Administrator 👋
            </p>

            <div className="dashboard-cards">

              <div className="card">
                <h3>
                  👥 Total
                  Users
                </h3>

                <p>
                  {
                    stats.totalUsers
                  }
                </p>
              </div>

              <div className="card">
                <h3>
                  🏪 Total
                  Stores
                </h3>

                <p>
                  {
                    stats.totalStores
                  }
                </p>
              </div>

              <div className="card">
                <h3>
                  ⭐ Total
                  Ratings
                </h3>

                <p>
                  {
                    stats.totalRatings
                  }
                </p>
              </div>

            </div>
          </>
        )}

        {activeTab ===
          "users" && (
          <Users />
        )}

        {activeTab ===
          "stores" && (
          <Stores />
        )}

      </div>
    </div>
  );
}

export default Dashboard;