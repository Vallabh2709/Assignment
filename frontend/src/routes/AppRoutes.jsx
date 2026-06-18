import { Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import AdminDashboard from "../pages/admin/Dashboard";
import StoreList from "../pages/user/StoreList";
import OwnerDashboard from "../pages/owner/Dashboard";
import ChangePassword from "../pages/owner/ChangePassword";


function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/admin/dashboard"
        element={<AdminDashboard />}
      />

      <Route
        path="/stores"
        element={<StoreList />}
      />

      <Route
        path="/owner/dashboard"
        element={<OwnerDashboard />}
      />

      <Route
  path="/admin/users"
  element={<Users />}
/>
<Route
  path="/admin/stores"
  element={<Stores />}
/>
<Route
  path="/owner/change-password"
  element={<ChangePassword />}
/>
    </Routes>

    
  );

  
}

export default AppRoutes;
import Users from "../pages/admin/Users";
import Stores from "../pages/admin/Stores";

