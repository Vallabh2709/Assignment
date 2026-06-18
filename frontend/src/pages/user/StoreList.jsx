import { useEffect, useState } from "react";
import { getStores, submitRating,changePassword, } from "../../api/userApi";
import UserSidebar from "../../components/UserSidebar";
import "../../styles/storeList.css";

function StoreList() {
  const [stores, setStores] = useState([]);
  const [ratings, setRatings] = useState({});
  const [search, setSearch] = useState("");
const [activeTab, setActiveTab] =
  useState("stores");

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
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const response = await getStores();

      setStores(response.data);

      const ratingMap = {};

      response.data.forEach((store) => {
        ratingMap[store.id] = store.my_rating || "";
      });

      setRatings(ratingMap);
    } catch (error) {
      console.error(error);
    }
  };

  const handleRatingChange = (
    storeId,
    value
  ) => {
    setRatings({
      ...ratings,
      [storeId]: value,
    });
  };

  const handleSubmit = async (
    storeId
  ) => {
    try {
      const rating =
        ratings[storeId];

      if (!rating) {
        alert(
          "Please select a rating"
        );
        return;
      }

      const response =
        await submitRating(
          storeId,
          rating
        );

      alert(response.message);

      fetchStores();
    } catch (error) {
      alert(
        error.response?.data
          ?.message ||
          "Failed to submit rating"
      );
    }
  };

  const filteredStores =
    stores.filter((store) =>
      store.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

    const handlePasswordUpdate = async () => {
  if (
    !currentPassword ||
    !newPassword ||
    !confirmPassword
  ) {
    alert("Please fill all fields");
    return;
  }

  if (
    newPassword !== confirmPassword
  ) {
    alert("Passwords do not match");
    return;
  }

  try {
    const response =
      await changePassword(
        currentPassword,
        newPassword
      );

    alert(response.message);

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

 return (
  <div className="store-page">
    <UserSidebar
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    />

    <div className="store-content">

      {activeTab === "stores" ? (
        <>
          <h1 className="store-title">
            🏪 Store List
          </h1>

          <input
            type="text"
            placeholder="🔍 Search Store..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="store-search"
          />

          <div className="store-grid">
            {filteredStores.map(
              (store) => (
                <div
                  key={store.id}
                  className="store-card"
                >
                  <div className="store-name">
                    {store.name}
                  </div>

                  <div className="store-address">
                    📍 {store.address}
                  </div>

                  <div className="rating-badge">
                    {store.overall_rating
                      ? `⭐ ${store.overall_rating} / 5`
                      : "No Ratings Yet"}
                  </div>

                  <div className="rating-section">
                    <select
                      className="rating-select"
                      value={
                        ratings[
                          store.id
                        ] || ""
                      }
                      onChange={(e) =>
                        handleRatingChange(
                          store.id,
                          e.target.value
                        )
                      }
                    >
                      <option value="">
                        Select Rating
                      </option>

                      <option value="1">
                        ⭐ 1
                      </option>

                      <option value="2">
                        ⭐⭐ 2
                      </option>

                      <option value="3">
                        ⭐⭐⭐ 3
                      </option>

                      <option value="4">
                        ⭐⭐⭐⭐ 4
                      </option>

                      <option value="5">
                        ⭐⭐⭐⭐⭐ 5
                      </option>
                    </select>

                    <button
                      className="submit-btn"
                      onClick={() =>
                        handleSubmit(
                          store.id
                        )
                      }
                    >
                      Submit
                    </button>
                  </div>
                </div>
              )
            )}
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
            maxWidth:
              "500px",
            boxShadow:
              "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h2>
            🔐 Update Password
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
            Update Password
          </button>
        </div>
      )}

    </div>
  </div>
);
}

export default StoreList;