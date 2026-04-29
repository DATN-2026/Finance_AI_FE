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

      {!isAuthRoute && (
        <button
          className="fixed bottom-8 right-8 z-50 flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-xl transition-transform hover:scale-105"
          onClick={() => navigate("/ai-assistant")}
          type="button"
        >
          <span className="material-symbols-outlined text-sm">forum</span>
          AI Assistant
        </button>
      )}
    </ThemeProvider>
  );
};

export default App;
