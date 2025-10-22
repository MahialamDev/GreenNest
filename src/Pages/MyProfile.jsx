import React, { useContext } from "react";
import { AuthContext } from "../Contex/AuthContex";
import { signOut } from "firebase/auth";
import { auth } from "../Firebase/Firebase.config";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";
import { FaSignOutAlt, FaEdit } from "react-icons/fa"; // 🆕 added icons

const MyProfile = () => {
  const { user, setUser, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogOut = () => {
    signOut(auth)
      .then(() => {
        toast.success("Logged out successfully!");
        setUser(null);
        navigate("/signin");
      })
      .catch((err) => toast.error(err.message));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg text-gray-600 animate-pulse">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-3xl font-extrabold text-red-600 animate-pulse">
          You must login first
        </h1>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-3xl shadow-2xl mt-16 border border-gray-200">
      {/* Profile Header */}
      <div className="flex flex-col items-center">
        <div className="relative">
          <img
            src={user.photoURL || "https://i.ibb.co/sdP0yB6x/images.jpg"}
            alt=""
            className="w-36 h-36 rounded-full object-cover border-4 border-gradient-to-r from-green-400 to-blue-500 shadow-lg"
            referrerPolicy="no-referrer"
          />
          <span className="absolute bottom-2 right-2 bg-green-500 w-5 h-5 rounded-full border-2 border-white"></span>
        </div>
        <h1 className="mt-4 text-3xl font-bold text-gray-800">
          {user.displayName || "Anonymous"}
        </h1>
        <p className="text-gray-500 mt-1">{user.email}</p>
      </div>

      {/* Profile Stats */}
      <div className="mt-8 grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl shadow-inner">
        <div className="flex flex-col items-center">
          <span className="text-gray-700 font-semibold">Email Verified</span>
          <span
            className={`mt-1 ${
              user.emailVerified ? "text-green-600" : "text-red-500"
            }`}
          >
            {user.emailVerified ? "✅ Yes" : "❌ No"}
          </span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-gray-700 font-semibold">UID</span>
          <span className="mt-1 text-gray-500 text-sm break-all">{user.uid}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-8 flex justify-center gap-4">
        <button
          className="flex items-center gap-2 bg-gradient-to-r from-indigo-400 to-purple-500 text-white font-bold py-2 px-6 rounded-full shadow-lg hover:scale-105 transform transition duration-300"
        >
          <FaEdit /> Edit Profile
        </button>

        <button
          onClick={handleLogOut}
          className="flex items-center gap-2 bg-gradient-to-r from-green-400 to-blue-500 text-white font-bold py-2 px-6 rounded-full shadow-lg hover:scale-105 transform transition duration-300"
        >
          <FaSignOutAlt /> Log Out
        </button>
      </div>
    </div>
  );
};

export default MyProfile;
