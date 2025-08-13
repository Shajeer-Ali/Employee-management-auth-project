import { Link, useNavigate } from "react-router-dom";
import { 
  getToken, 
  clearAuthData, 
  getRole, 
  getUserId, 
  getUsername, 
  getEmail 
} from "../auth/authUtils";
import { useState } from "react";
import { User, LogOut, UserPlus } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();
  const token = getToken();
  const role = getRole();
  const userId = getUserId();
  const username = getUsername();
  const email = getEmail();

  const [showProfile, setShowProfile] = useState(false);

  const handleLogout = () => {
    clearAuthData();
    navigate("/auth/signin");
  };

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow-lg">
      {/* Logo */}
      <Link to="/" className="text-xl font-bold hover:text-blue-400">
        Employee Management
      </Link>

      {/* Links */}
      <div className="flex gap-4 items-center">
        {!token ? (
          <>
            <Link
              to="/auth/signup"
              className="hover:text-green-400 flex items-center gap-1"
            >
              <UserPlus size={18} /> Register
            </Link>
          </>
        ) : (
          <>
            <button
              onClick={() => setShowProfile(true)}
              className="hover:text-blue-400 flex items-center gap-1"
            >
              <User size={18} /> Profile
            </button>

            <button
              onClick={handleLogout}
              className="hover:text-red-400 flex items-center gap-1 mr-12 "
            >
              <LogOut size={18} /> Logout
            </button>
          </>
        )}
      </div>

      {/* Profile Popup */}
      {showProfile && token && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white text-black p-6 rounded-lg shadow-lg w-80">
            <h2 className="text-xl font-bold mb-4">Profile Details</h2>
            <p><strong>ID:</strong> {userId}</p>
            <p><strong>Username:</strong> {username}</p>
            <p><strong>Email:</strong> {email}</p>
            <p><strong>Role:</strong> {role}</p>
            <button
              onClick={() => setShowProfile(false)}
              className="mt-4 bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
