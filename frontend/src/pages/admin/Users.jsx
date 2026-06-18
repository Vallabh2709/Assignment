import { useEffect, useState } from "react";
import {
  getUsers,
  createUser,
} from "../../api/adminApi";

function Users() {
  const [users, setUsers] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [roleFilter, setRoleFilter] =
    useState("");

  const [selectedUser, setSelectedUser] =
    useState(null);

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: "",
      address: "",
      role: "USER",
    });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers =
    async () => {
      try {
        const response =
          await getUsers();

        setUsers(
          response.data || []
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
          await createUser(
            formData
          );

        alert(
          response.message
        );

        setFormData({
          name: "",
          email: "",
          password: "",
          address: "",
          role: "USER",
        });

        fetchUsers();
      } catch (error) {
        alert(
          error.response?.data
            ?.message ||
            "Failed to create user"
        );
      }
    };

  const handleViewUser = (
    user
  ) => {
    setSelectedUser(user);
  };

  const filteredUsers =
    users.filter((user) => {
      const matchesSearch =
        user.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        user.email
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesRole =
        roleFilter === "" ||
        user.role === roleFilter;

      return (
        matchesSearch &&
        matchesRole
      );
    });

  return (
    <div>
      <h1
        style={{
          marginBottom: "20px",
        }}
      >
        Users Management
      </h1>

      {/* CREATE USER */}

      <div className="admin-section">
        <h2
          style={{
            marginBottom:
              "20px",
          }}
        >
          Add User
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
            placeholder="Full Name"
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
            placeholder="Email"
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
            type="password"
            name="password"
            placeholder="Password"
            value={
              formData.password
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
            placeholder="Address"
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
            name="role"
            value={
              formData.role
            }
            onChange={
              handleChange
            }
            className="admin-select"
          >
            <option value="USER">
              USER
            </option>

            <option value="STORE_OWNER">
              STORE OWNER
            </option>

            <option value="ADMIN">
              ADMIN
            </option>
          </select>

          <button
            type="submit"
            className="admin-btn"
          >
            Create User
          </button>
        </form>
      </div>

      {/* USER LIST */}

      <div className="admin-section">
        <h2
          style={{
            marginBottom:
              "20px",
          }}
        >
          Users List
        </h2>

        <div
          style={{
            display: "flex",
            gap: "15px",
            marginBottom:
              "20px",
          }}
        >
          <input
            type="text"
            placeholder="Search User..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="admin-input"
          />

          <select
            value={roleFilter}
            onChange={(e) =>
              setRoleFilter(
                e.target.value
              )
            }
            className="admin-select"
          >
            <option value="">
              All Roles
            </option>

            <option value="USER">
              USER
            </option>

            <option value="STORE_OWNER">
              STORE OWNER
            </option>

            <option value="ADMIN">
              ADMIN
            </option>
          </select>
        </div>

        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map(
              (user) => (
                <tr
                  key={user.id}
                >
                  <td>{user.id}</td>

                  <td>
                    {user.name}
                  </td>

                  <td>
                    <span
                      style={{
                        padding:
                          "6px 12px",
                        borderRadius:
                          "20px",
                        background:
                          user.role ===
                          "ADMIN"
                            ? "#fee2e2"
                            : user.role ===
                              "STORE_OWNER"
                            ? "#dbeafe"
                            : "#dcfce7",
                        color:
                          user.role ===
                          "ADMIN"
                            ? "#dc2626"
                            : user.role ===
                              "STORE_OWNER"
                            ? "#2563eb"
                            : "#16a34a",
                        fontWeight:
                          "600",
                      }}
                    >
                      {user.role}
                    </span>
                  </td>

                  <td>
                    <button
                      className="admin-btn"
                      onClick={() =>
                        handleViewUser(
                          user
                        )
                      }
                    >
                      👁 View
                    </button>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>

      {/* VIEW USER MODAL */}

      {selectedUser && (
        <div
          style={{
            position:
              "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background:
              "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent:
              "center",
            alignItems:
              "center",
            zIndex: 999,
          }}
        >
          <div
            style={{
              background:
                "white",
              padding: "30px",
              borderRadius:
                "12px",
              width: "500px",
              boxShadow:
                "0 5px 20px rgba(0,0,0,0.2)",
            }}
          >
            <h2
              style={{
                marginBottom:
                  "20px",
              }}
            >
              User Details
            </h2>

            <p>
              <strong>ID:</strong>{" "}
              {
                selectedUser.id
              }
            </p>

            <p>
              <strong>Name:</strong>{" "}
              {
                selectedUser.name
              }
            </p>

            <p>
              <strong>Email:</strong>{" "}
              {
                selectedUser.email
              }
            </p>

            <p>
              <strong>Address:</strong>{" "}
              {
                selectedUser.address
              }
            </p>

            <p>
              <strong>Role:</strong>{" "}
              {
                selectedUser.role
              }
            </p>

            <button
              className="admin-btn"
              onClick={() =>
                setSelectedUser(
                  null
                )
              }
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Users;