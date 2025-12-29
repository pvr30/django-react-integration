import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { auth, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b bg-blue-950">
      {/* Left side */}
      <div className="text-xl font-semibold">
        <Link to="/">Notes App</Link>
      </div>

      {/* Right side */}
      <div className="space-x-5">
        {!auth?.access ? (
          <>
            <Link
              to="/login"
              className="text-white hover:underline"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="text-white hover:underline"
            >
              Register
            </Link>
          </>
        ) : (
          <button
            onClick={handleLogout}
            className="text-white hover:underline"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
