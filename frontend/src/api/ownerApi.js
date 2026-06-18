import api from "./axios";

export const getOwnerDashboard =
  async () => {

    const token =
      localStorage.getItem("token");

    const response =
      await api.get(
        "/owner/dashboard",
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    return response.data;
};

export const updatePassword =
  async (
    currentPassword,
    newPassword
  ) => {
    const token =
      localStorage.getItem(
        "token"
      );

    const response =
      await api.put(
        "/owner/change-password",
        {
          currentPassword,
          newPassword,
        },
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    return response.data;
};