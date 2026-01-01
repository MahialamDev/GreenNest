import React, { useContext} from "react";
import { Link, useNavigate } from "react-router";
import { useState } from "react";
import { FaEye, FaEyeSlash, FaUser, FaImage } from "react-icons/fa";
import MyContainar from "../../Layouts/MyContainar";
import {
  createUserWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "../../Firebase/Firebase.config";
import { toast } from "react-toastify";
import { AuthContext } from "../../Contex/AuthContex";
import { MdEmail, MdLock } from "react-icons/md";

const SignUp = () => {
  const [show, setShow] = useState(false);

  const { error, setError, setUser } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleSingUp = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    const photoURL = e.target.photo.value;
    const displayName = e.target.name.value;

    if (displayName.length === 0)
      return toast.warning("Please Enter Your Name");

    if (email.length === 0) return toast.warning("Please enter a valid email.");

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    if (!passwordRegex.test(password)) {
      setError(
        "Password must be at least 6 characters, include one uppercase and one lowercase letter."
      );
      toast.warning(error);
      return;
    }

    const handleLogOut = () => {
      signOut(auth)
        .then(() => {
          setUser(null);
        })
        .catch((err) => toast(err.message));
    };

    createUserWithEmailAndPassword(auth, email, password)
      .then((res) => {
        toast("SignUp Successfully !!");
        handleLogOut();
        // updateProfile
        updateProfile(res.user, {
          displayName,
          photoURL,
        })
          .then(() => {
            navigate("/signin");
          })
          .catch();
      })
      .catch((err) => {
        toast.error(err.message);
      });
  };

  return (
<section className="bg-gradient-to-br from-[#ADDBC7] to-[#e8f5ef]">
  <MyContainar className="min-h-lvh flex items-center justify-center px-4">
    <div
      className="w-full max-w-5xl flex flex-col md:flex-row items-center gap-6
      bg-white/60 backdrop-blur-lg shadow-2xl rounded-2xl overflow-hidden"
    >
      {/* Left: Sign Up Form */}
      <div className="flex-1 w-full flex justify-center py-8">
        <form
          onSubmit={handleSingUp}
          className="w-full max-w-[380px] bg-white rounded-xl shadow-lg p-6 space-y-4 text-[#157759]/60"
        >
          <h1 className="text-2xl font-bold text-center text-gray-800">
            Create Account
          </h1>

          {/* Name */}
          <div>
            <label className="text-sm text-gray-600">Full Name</label>
            <div className="relative">
              <FaUser
                className="absolute left-3 top-1/2 -translate-y-1/2
                text-gray-400 z-10 pointer-events-none"
              />
              <input
                type="text"
                name="name"
                placeholder="John Doe"
                className="input input-bordered w-full pl-10
                focus:border-[#157759]"
                required
              />
            </div>
          </div>

          {/* Photo URL */}
          <div>
            <label className="text-sm text-gray-600">Photo URL</label>
            <div className="relative">
              <FaImage
                className="absolute left-3 top-1/2 -translate-y-1/2
                text-gray-400 z-10 pointer-events-none"
              />
              <input
                type="text"
                name="photo"
                placeholder="https://photo.url"
                className="input input-bordered w-full pl-10
                focus:border-[#157759]"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="text-sm text-gray-600">Email</label>
            <div className="relative">
              <MdEmail
                className="absolute left-3 top-1/2 -translate-y-1/2
                text-gray-400 z-10 pointer-events-none"
              />
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                className="input input-bordered w-full pl-10
                focus:border-[#157759]"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-sm text-gray-600">Password</label>
            <div className="relative">
              <MdLock
                className="absolute left-3 top-1/2 -translate-y-1/2
                text-gray-400 z-10 pointer-events-none"
              />
              <input
                type={show ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                className="input input-bordered w-full pl-10 pr-10
                focus:border-[#157759]"
                required
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                className="absolute right-3 top-1/2 -translate-y-1/2
                text-gray-500 hover:text-[#157759] z-20"
              >
                {show ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {/* Redirect */}
          <p className="text-sm text-center text-gray-600">
            Already have an account?{" "}
            <Link to="/signin" className="text-[#157759] font-medium">
              Sign In
            </Link>
          </p>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-[#157759]
            text-white font-medium transition-all
            hover:scale-[1.02] hover:shadow-lg"
          >
            Sign Up
          </button>
        </form>
      </div>

      {/* Right: Info */}
      <div className="flex-1 px-8 py-10 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
          Join Our Community 🚀
        </h1>
        <p className="mt-4 text-gray-600 text-lg leading-relaxed">
          Create your account to unlock powerful features, manage your services,
          and become part of a growing community built for success.
        </p>
      </div>
    </div>
  </MyContainar>
</section>

  );
};

export default SignUp;
