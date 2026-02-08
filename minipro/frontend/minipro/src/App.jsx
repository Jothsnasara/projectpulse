

import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Manager from "./components/Manager";
import Member from "./components/Member";
import Admin from "./components/Admin";
import ProtectedRoute from "./components/Protectedroute";
import Register from "./components/Register";
import VerifyOtp from "./components/VerifyOtp";
import ForgotPassword from "./components/Forgotpassword";
import ResetPassword from "./components/ResetPassword";











function App() {
  return (
    
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        //<Route path="/reset-password" element={<ResetPassword/>} />


        {/* Role-based protected routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="admin">
              <Admin />
            </ProtectedRoute>
          }
        />

        <Route
          path="/manager"
          element={
            <ProtectedRoute allowedRole="manager">
              <Manager />
            </ProtectedRoute>
          }
        />

        <Route
          path="/member"
          element={
            <ProtectedRoute allowedRole="member">
              <Member />
            </ProtectedRoute>
          }
        />
      </Routes>
   
  );
}

export default App;



