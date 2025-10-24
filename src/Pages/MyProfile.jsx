import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Contex/AuthContex";
import { signOut, updateProfile } from "firebase/auth";
import { auth } from "../Firebase/Firebase.config";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";
import {
  FaSignOutAlt,
  FaEdit,
  FaSave,
  FaTimes,
  FaImage,
  FaLink,
  FaUser,
} from "react-icons/fa";

const MyProfile = () => {
  const { user, setUser, loading } = useContext(AuthContext);
  const [edit, setEdit] = useState(false);
  const [name, setName] = useState(user?.displayName || "");
  const [photoURL, setPhotoURL] = useState(
    user?.photoURL || "https://i.ibb.co/sdP0yB6x/images.jpg"
  );

   useEffect(() => {
    if (user) {
      setName(user.displayName || "");
      setPhotoURL(user.photoURL || "https://i.ibb.co/sdP0yB6x/images.jpg");
    }
  }, [user]);

  const navigate = useNavigate();

  const handleEditProfile = () => setEdit(!edit);

  const handleSave = () => {
    if (!auth.currentUser) return;
    if (name.length === 0) return toast.error("Please enter your name.")

    updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: photoURL,
    })
      .then(() => {
        // update UI
        setUser({ ...auth.currentUser });
        setEdit(false);
        toast.success("Profile updated successfully!");
      })

      .catch((err) => toast.error(err.message));
  };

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
    <div className="max-w-md text-black mx-auto p-6 bg-white rounded-3xl shadow-2xl mt-16 border border-gray-200">
      {/* Profile Header */}
      <div className="flex flex-col items-center">
        <div className="relative flex flex-col items-center justify-center">
          <img
            src={photoURL}
            alt=""
            className="w-36 h-36 rounded-full object-cover border-4 border-gradient-to-r from-green-400 to-blue-500 shadow-lg"
            referrerPolicy="no-referrer"
          />

          {edit ? (
            <div className="w-full mt-3">
              <label className="text-sm font-semibold text-[#157759] flex items-center gap-2 mb-2">
                <FaImage className="text-[#157759]" />
                <span>Photo URL</span>
              </label>

              <div className="relative">
                <FaLink className="absolute left-3 top-1/2 -translate-y-1/2 text-[#16A34A] opacity-80" />
                <input
                  type="text"
                  value={photoURL}
                  onChange={(e) => setPhotoURL(e.target.value)}
                  placeholder="Enter image link..."
                  className="w-full text-sm pl-10 pr-3 py-2 border border-[#CDE9CD] focus:border-[#157759] focus:ring-1 focus:ring-[#157759] rounded-xl outline-none transition-all duration-300 placeholder-gray-400 bg-[#E6F7E7]/80 shadow-sm hover:shadow-md"
                />
              </div>
            </div>
          ) : (
            ""
          )}

          {!edit && (
            <span className="absolute bottom-2 right-2 bg-green-500 w-5 h-5 rounded-full border-2 border-white"></span>
          )}
        </div>

        <div className="mt-4 flex flex-col items-center">
          {edit ? (
            <div className="w-full mt-3">
  <label className="text-sm font-semibold text-[#157759] flex items-center gap-2 mb-2">
    <FaUser className="text-[#157759]" />
    <span>Name</span>
  </label>

  <div className="relative">
    <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[#16A34A] opacity-80" />
    <input
      type="text"
      value={name}
      onChange={(e) => setName(e.target.value)}
      placeholder="Enter your name"
      className="w-full text-sm pl-10 pr-3 py-2 border border-[#CDE9CD] focus:border-[#157759] focus:ring-1 focus:ring-[#157759] rounded-xl outline-none transition-all duration-300 placeholder-gray-400 bg-[#E6F7E7]/80 shadow-sm hover:shadow-md"
    />
  </div>
</div>
          ) : (
            <p className="text-3xl font-bold text-gray-800">
              {user.displayName || "Anonymous"}
            </p>
          )}
          <p className="text-gray-500 mt-4">{user.email}</p>
        </div>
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
          <span className="mt-1 text-gray-500 text-sm break-all">
            {user.uid}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-8 flex justify-center flex-col md:flex-row gap-2 ">
        {!edit ? (
          <button
            className="flex  md:text-left items-center justify-center md:justify-start gap-2 bg-gradient-to-r from-indigo-400 to-purple-500 text-white font-bold py-2 px-6 rounded-full shadow-lg hover:scale-105 transform transition duration-300"
            onClick={handleEditProfile}
          >
            <FaEdit /> Edit Profile
          </button>
        ) : (
          <div className=" flex items-center justify-between gap-2">
            <button
              onClick={handleSave}
              className="flex items-center gap-2 bg-green-500 text-white font-bold py-2 px-6 rounded-full shadow-lg hover:scale-105 transition"
            >
              <FaSave /> Save
            </button>
            <button
              onClick={() => setEdit(false)}
              className="flex items-center gap-2 bg-red-500 text-white font-bold py-2 px-6 rounded-full shadow-lg hover:scale-105 transition"
            >
              <FaTimes /> Cancel
            </button>
          </div>
        )}

        <div className="flex justify-center mt-3 md:mt-0 ">
          <button
            onClick={handleLogOut}
            className="flex items-center gap-2 bg-gradient-to-r from-green-400 to-blue-500 text-white font-bold py-2 px-6 rounded-full shadow-lg hover:scale-105 transform transition duration-300"
          >
            <FaSignOutAlt /> Log Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
