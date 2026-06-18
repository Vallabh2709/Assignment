import { useEffect, useState } from "react";
import {
  getOwnerDashboard,
  updatePassword,
} from "../../api/ownerApi";
import OwnerSidebar from "../../components/OwnerSidebar";

function Dashboard() {
  const [data, setData] = useState(null);

  const [activeTab, setActiveTab] =
    useState("dashboard");

  const [
    currentPassword,
    setCurrentPassword,
  ] = useState("");

  const [
    newPassword,
    setNewPassword,
  ] = useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response =
        await getOwnerDashboard();

      setData(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handlePasswordUpdate =
    async () => {
      if (
        !currentPassword ||
        !newPassword ||
        !confirmPassword
      ) {
        alert(
          "Please fill all fields"
        );
        return;
      }

      if (
        newPassword !==
        confirmPassword
      ) {
        alert(
          "Passwords do not match"
        );
        return;
      }

      try {
        const response =
          await updatePassword(
            currentPassword,
            newPassword
          );

        alert(
          response.message
        );

        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } catch (error) {
        alert(
          error.response?.data
            ?.message ||
            "Update failed"
        );
      }
    };

  if (!data) {
    return <h2>Loading...</h2>;
  }

  return (
    <div
      style={{
        display: "flex",
      }}
    >
      <OwnerSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div
        style={{
          flex: 1,
          padding: "30px",
          background: "#f5f7fb",
          minHeight: "100vh",
        }}
      >
        {activeTab ===
        "dashboard" ? (
          <>
            <h1
              style={{
                marginBottom:
                  "25px",
                color: "#1e293b",
              }}
            >
              Store Owner Dashboard
            </h1>

            <div
              style={{
                display: "flex",
                gap: "20px",
                flexWrap:
                  "wrap",
                marginBottom:
                  "30px",
              }}
            >
              <div
                style={{
                  background:
                    "white",
                  padding:
                    "20px",
                  borderRadius:
                    "12px",
                  boxShadow:
                    "0 2px 10px rgba(0,0,0,0.1)",
                  minWidth:
                    "260px",
                }}
              >
                <h3>
                  My Store
                </h3>

                <p
                  style={{
                    fontSize:
                      "22px",
                    fontWeight:
                      "bold",
                  }}
                >
                  {
                    data.store
                      ?.name
                  }
                </p>

                <p
                  style={{
                    color:
                      "#666",
                  }}
                >
                  {
                    data.store
                      ?.address
                  }
                </p>
              </div>

              <div
                style={{
                  background:
                    "white",
                  padding:
                    "20px",
                  borderRadius:
                    "12px",
                  boxShadow:
                    "0 2px 10px rgba(0,0,0,0.1)",
                  minWidth:
                    "260px",
                }}
              >
                <h3>
                  Average
                  Rating
                </h3>

                <h2>
                  ⭐{" "}
                  {
                    data.averageRating
                  }
                </h2>
              </div>

              <div
                style={{
                  background:
                    "white",
                  padding:
                    "20px",
                  borderRadius:
                    "12px",
                  boxShadow:
                    "0 2px 10px rgba(0,0,0,0.1)",
                  minWidth:
                    "260px",
                }}
              >
                <h3>
                  Total
                  Ratings
                </h3>

                <h2>
                  {
                    data
                      .ratings
                      .length
                  }
                </h2>
              </div>
            </div>

            <div
              style={{
                background:
                  "white",
                padding:
                  "20px",
                borderRadius:
                  "12px",
                boxShadow:
                  "0 2px 10px rgba(0,0,0,0.1)",
              }}
            >
              <h2>
                Customer
                Ratings
              </h2>

              <table
                style={{
                  width:
                    "100%",
                  borderCollapse:
                    "collapse",
                }}
              >
                <thead>
                  <tr
                    style={{
                      background:
                        "#1e293b",
                      color:
                        "white",
                    }}
                  >
                    <th
                      style={{
                        padding:
                          "12px",
                      }}
                    >
                      Customer
                      Name
                    </th>

                    <th
                      style={{
                        padding:
                          "12px",
                      }}
                    >
                      Email
                    </th>

                    <th
                      style={{
                        padding:
                          "12px",
                      }}
                    >
                      Rating
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {data.ratings.map(
                    (
                      rating,
                      index
                    ) => (
                      <tr
                        key={
                          index
                        }
                      >
                        <td
                          style={{
                            padding:
                              "12px",
                            borderBottom:
                              "1px solid #ddd",
                          }}
                        >
                          {
                            rating.name
                          }
                        </td>

                        <td
                          style={{
                            padding:
                              "12px",
                            borderBottom:
                              "1px solid #ddd",
                          }}
                        >
                          {
                            rating.email
                          }
                        </td>

                        <td
                          style={{
                            padding:
                              "12px",
                            borderBottom:
                              "1px solid #ddd",
                          }}
                        >
                          {"⭐".repeat(
                            rating.rating
                          )}{" "}
                          (
                          {
                            rating.rating
                          }
                          )
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div
            style={{
              background:
                "white",
              padding:
                "30px",
              borderRadius:
                "12px",
              boxShadow:
                "0 2px 10px rgba(0,0,0,0.1)",
              maxWidth:
                "500px",
            }}
          >
            <h2>
              Update
              Password
            </h2>

            <input
              type="password"
              placeholder="Current Password"
              value={
                currentPassword
              }
              onChange={(e) =>
                setCurrentPassword(
                  e.target.value
                )
              }
              style={{
                width:
                  "100%",
                padding:
                  "12px",
                marginTop:
                  "20px",
                marginBottom:
                  "15px",
              }}
            />

            <input
              type="password"
              placeholder="New Password"
              value={
                newPassword
              }
              onChange={(e) =>
                setNewPassword(
                  e.target.value
                )
              }
              style={{
                width:
                  "100%",
                padding:
                  "12px",
                marginBottom:
                  "15px",
              }}
            />

            <input
              type="password"
              placeholder="Confirm New Password"
              value={
                confirmPassword
              }
              onChange={(e) =>
                setConfirmPassword(
                  e.target.value
                )
              }
              style={{
                width:
                  "100%",
                padding:
                  "12px",
                marginBottom:
                  "20px",
              }}
            />

            <button
              onClick={
                handlePasswordUpdate
              }
              style={{
                background:
                  "#2563eb",
                color:
                  "white",
                border:
                  "none",
                padding:
                  "12px 20px",
                borderRadius:
                  "8px",
                cursor:
                  "pointer",
              }}
            >
              Update
              Password
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;