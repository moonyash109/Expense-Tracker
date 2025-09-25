import { Routes, Route, Navigate } from "react-router-dom"
import Login from "./pages/Auth/Login"
import SignUp from "./pages/Auth/SignUp"
import Income from "./pages/Dashboard/Income"
import Expense from "./pages/Dashboard/Expense"
import Home from "./pages/Dashboard/Home"
import UserProvider from "./context/UserContext";
import {Toaster} from "react-hot-toast";

export default function App() {
  return (
    <UserProvider>
      <div>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />

          {/* Protected routes */}
          <Route path="/" element={

            <Login />

          } />
          <Route path="/dashboard" element={

            <Home />

          } />
          <Route path="/income" element={

            <Income />

          } />
          <Route path="/expense" element={

            <Expense />

          } />

          {/* Catch-all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      
      <Toaster
       toastOptions = {{
        className:"",
        style:{ fontSize:'13px'},
       }}
       />
    
    </UserProvider> 
  );
}

function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
}