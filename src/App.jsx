// File: src/App.jsx
import { useLocation, useNavigate } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import AppRoutes from "./routes/AppRoutes";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AUTH_PATHS = ["/login", "/register", "/forgot-password"];

const App = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isAuthRoute = AUTH_PATHS.includes(location.pathname);

  return (
    <ThemeProvider>
      <ToastContainer />
      <AppRoutes />
    </ThemeProvider>
  );
};

export default App;
