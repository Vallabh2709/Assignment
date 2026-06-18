import api from "./axios";

export const getStores = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get(
    "/user/stores",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const submitRating = async (
  storeId,
  rating
) => {
  const token = localStorage.getItem("token");

  const response = await api.post(
    "/user/ratings",
    {
      storeId,
      rating,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const changePassword =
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
        "/auth/change-password",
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