import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/templates" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">TH</span>
            </div>
            <span className="font-bold text-xl text-gray-900">TemplateHub</span>
          </Link>

          {/* Nav links */}
          <div className="flex items-center gap-6">
            {isLoggedIn ? (
              <>
                <Link
                  to="/templates"
                  className="text-gray-600 hover:text-indigo-600 font-medium transition-colors"
                >
                  Templates
                </Link>
                <Link
                  to="/favorites"
                  className="text-gray-600 hover:text-indigo-600 font-medium transition-colors"
                >
                  ❤️ My Favorites
                </Link>
                <span className="text-sm text-gray-500">Hi, {user?.name?.split(" ")[0]}</span>
                <button
                  onClick={handleLogout}
                  className="btn-secondary text-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-indigo-600 font-medium">
                  Login
                </Link>
                <Link to="/register" className="btn-primary text-sm">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
