import api from "./axios";

export const getDashboardData = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get(
    "/admin/dashboard",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};
export const getUsers = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get(
    "/admin/users",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};
export const getStores = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get(
    "/admin/stores",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const createStore = async (
  storeData
) => {
  const token =
    localStorage.getItem("token");

  const response =
    await api.post(
      "/stores",
      storeData,
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      }
    );

  return response.data;
};


export const createUser = async (
  userData
) => {
  const token =
    localStorage.getItem("token");

  const response =
    await api.post(
      "/admin/users",
      userData,
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      }
    );

  return response.data;
};