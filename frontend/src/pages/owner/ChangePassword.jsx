import { useState } from "react";

function ChangePassword() {
  const [oldPassword, setOldPassword] =
    useState("");

  const [newPassword, setNewPassword] =
    useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      "Password Update API Coming Next"
    );
  };

  return (
    <div
      style={{
        padding: "30px",
      }}
    >
      <h1>Update Password</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "400px",
        }}
      >
        <input
          type="password"
          placeholder="Current Password"
          value={oldPassword}
          onChange={(e) =>
            setOldPassword(
              e.target.value
            )
          }
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
          }}
        />

        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) =>
            setNewPassword(
              e.target.value
            )
          }
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
          }}
        />

        <button
          type="submit"
        >
          Update Password
        </button>
      </form>
    </div>
  );
}

export default ChangePassword;