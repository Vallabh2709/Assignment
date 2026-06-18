import {
  useEffect,
  useState,
} from "react";

import {
  getStores,
  getUsers,
  createStore,
} from "../../api/adminApi";

function Stores() {
  const [stores, setStores] =
    useState([]);

  const [owners, setOwners] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      address: "",
      owner_id: "",
    });

  useEffect(() => {
    fetchStores();
    fetchOwners();
  }, []);

  const fetchStores =
    async () => {
      try {
        const response =
          await getStores();

        setStores(
          response.data || []
        );
      } catch (error) {
        console.error(error);
      }
    };

  const fetchOwners =
    async () => {
      try {
        const response =
          await getUsers();

        const storeOwners =
          response.data.filter(
            (user) =>
              user.role ===
              "STORE_OWNER"
          );

        setOwners(
          storeOwners
        );
      } catch (error) {
        console.error(error);
      }
    };

  const handleChange = (
    e
  ) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      try {
        const response =
          await createStore(
            formData
          );

        alert(
          response.message
        );

        setFormData({
          name: "",
          email: "",
          address: "",
          owner_id: "",
        });

        fetchStores();
      } catch (error) {
        alert(
          error.response?.data
            ?.message ||
            "Failed to create store"
        );
      }
    };

  const filteredStores =
    stores.filter((store) =>
      store.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        ) ||
      store.email
        .toLowerCase()
        .includes(
          search.toLowerCase()
        ) ||
      store.address
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (
    <div>
      <h1
        style={{
          marginBottom: "20px",
        }}
      >
        Stores Management
      </h1>

      {/* CREATE STORE */}

      <div className="admin-section">
        <h2
          style={{
            marginBottom:
              "20px",
          }}
        >
          Add Store
        </h2>

        <form
          onSubmit={
            handleSubmit
          }
          className="admin-form"
        >
          <input
            type="text"
            name="name"
            placeholder="Store Name"
            value={
              formData.name
            }
            onChange={
              handleChange
            }
            className="admin-input"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Store Email"
            value={
              formData.email
            }
            onChange={
              handleChange
            }
            className="admin-input"
            required
          />

          <input
            type="text"
            name="address"
            placeholder="Store Address"
            value={
              formData.address
            }
            onChange={
              handleChange
            }
            className="admin-input"
            required
          />

          <select
            name="owner_id"
            value={
              formData.owner_id
            }
            onChange={
              handleChange
            }
            className="admin-select"
            required
          >
            <option value="">
              Select Store
              Owner
            </option>

            {owners.map(
              (owner) => (
                <option
                  key={
                    owner.id
                  }
                  value={
                    owner.id
                  }
                >
                  {
                    owner.name
                  }
                </option>
              )
            )}
          </select>

          <button
            type="submit"
            className="admin-btn"
          >
            Create Store
          </button>
        </form>
      </div>

      {/* STORE LIST */}

      <div className="admin-section">
        <h2
          style={{
            marginBottom:
              "20px",
          }}
        >
          Stores List
        </h2>

        <input
          type="text"
          placeholder="Search Store / Email / Address"
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          className="admin-input"
          style={{
            marginBottom:
              "20px",
          }}
        />

        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>Owner</th>
            </tr>
          </thead>

          <tbody>
            {filteredStores.map(
              (store) => (
                <tr
                  key={store.id}
                >
                  <td>
                    {store.id}
                  </td>

                  <td>
                    {store.name}
                  </td>

                  <td>
                    {store.email}
                  </td>

                  <td>
                    {
                      store.address
                    }
                  </td>

                  <td>
                    {
                      store.owner_name
                    }
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Stores;