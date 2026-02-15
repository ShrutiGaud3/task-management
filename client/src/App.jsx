import { Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { ToastContainer } from "react-toastify";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/DashBoard";
import { logoutUser } from "./feature/auth/authSlice";
import TaskFormModal from "./components/TaskFormModal";

const App = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      
      {/* Navbar */}
      <nav className="bg-gray-800 text-white px-6 py-3 flex justify-between items-center shadow">
        <h1 className="font-bold text-lg">Task Manager</h1>

        <div className="flex gap-4 items-center">
          {!user ? (
            <>
              <Link to="/login" className="hover:text-indigo-400">
                Login
              </Link>
              <Link to="/register" className="hover:text-indigo-400">
                Register
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-500 px-4 py-1 rounded hover:bg-red-600 transition"
            >
              Logout
            </button>
          )}
        </div>
      </nav>

      {/* Routes */}
      <main className="flex-1 flex items-center justify-center ">
        <Routes>

          <Route 
            path="/login" 
            element={!user ? <LoginPage /> : <Navigate to="/dashboard" />} 
          />
          
          <Route 
            path="/register" 
            element={!user ? <RegisterPage /> : <Navigate to="/dashboard" />} 
          />

          <Route
            path="/dashboard"
            element={user ? <Dashboard /> : <Navigate to="/login" />}
          />

          <Route
            path="*"
            element={<Navigate to={user ? "/dashboard" : "/login"} />}
          />

           <Route
            path="/taskmodal"
            element={<TaskFormModal/>}
          />

        </Routes>
      </main>

      <ToastContainer />
    </div>
  );
};

export default App;
