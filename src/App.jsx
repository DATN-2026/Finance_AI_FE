// File: src/App.jsx
import { ThemeProvider } from "./context/ThemeContext";
import AppRoutes from "./routes/AppRoutes";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  return (
    <ThemeProvider>
      <ToastContainer />
      <AppRoutes />
    </ThemeProvider>
  );
};

export default App;
