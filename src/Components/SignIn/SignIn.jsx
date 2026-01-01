import { Link, useNavigate } from "react-router";
import {
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";

import { toast } from "react-toastify";
import { useContext, useEffect, useRef, useState } from "react";
import { FaEye, FaEyeSlash , FaGoogle} from "react-icons/fa";
import MyContainar from "../../Layouts/MyContainar";
import { auth } from "../../Firebase/Firebase.config";
import { AuthContext } from "../../Contex/AuthContex";
import { MdEmail, MdLock } from "react-icons/md";

const Signin = () => {
  const { user, setUser } = useContext(AuthContext);
  const emailRef = useRef(null);
  const [show, setShow] = useState(false);

  const navigate = useNavigate()
  
  useEffect(() => {
    if (user) {
    navigate("/")
  }
  },[user])

  const handleSignIn = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    signInWithEmailAndPassword(auth, email, password)
      .then((res) => {
        toast.success("LogIn Succesfully!");
        setUser(res.user);
      })
      .catch((err) => toast.error(err.message));
  };

  const googleProvider = new GoogleAuthProvider();
  const handleGoogleLogin = () => {
    signInWithPopup(auth, googleProvider)
      .then((res) => {
        setUser(res.user);
        toast("Signed In");
      })
      .catch((err) => toast(err.message));
  };

  const handleForgetPass = () => {
    const email = emailRef.current.value;
    if (email.length === 0) return toast.warning("Please enter your email.");
    sendPasswordResetEmail(auth, email)
      .then(() =>
        toast.success("Please check your email to reset password...!")
      )
      .catch((err) => toast.error(err.message));
  };

  const handleLogOut = () => {
    signOut(auth)
      .then(() => {
        toast("Sign Out ...!");
        setUser(null);
      })
      .catch((err) => toast(err.message));
  };

  return (
<section className="bg-gradient-to-br from-[#ADDBC7] to-[#e8f5ef]">
  <MyContainar className="min-h-lvh flex items-center justify-center px-4">
    <div
      className="w-full max-w-5xl flex flex-col md:flex-row items-center gap-6
      bg-white/60 backdrop-blur-lg shadow-2xl rounded-2xl overflow-hidden"
    >
      {/* Left: Form */}
      <div className="flex-1 w-full flex justify-center py-8">
        <div className="w-full max-w-[360px] bg-white rounded-xl shadow-lg p-6">
          {!user && (
            <form onSubmit={handleSignIn} className="space-y-4 text-[#157759]/60">
              <h1 className="text-2xl font-bold text-center text-gray-800">
                Sign In
              </h1>

              {/* Email */}
              <div>
                <label className="text-sm text-gray-600">Email</label>
                <div className="relative">
                  <MdEmail
                    className="absolute left-3 top-1/2 -translate-y-1/2
                    text-gray-400 z-10 pointer-events-none"
                  />
                  <input
                    ref={emailRef}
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

              {/* Forgot */}
              <div className="text-right">
                <button
                  type="button"
                  onClick={handleForgetPass}
                  className="text-sm text-[#157759] hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#157759]
                text-white font-medium transition-all
                hover:scale-[1.02] hover:shadow-lg"
              >
                Sign In
              </button>

              {/* Divider */}
              <div className="text-center text-gray-400 text-sm">OR</div>

              {/* Google */}
              <button
                type="button"
                onClick={handleGoogleLogin}
                className="w-full flex items-center justify-center gap-2
                py-2.5 border rounded-xl hover:bg-gray-100 transition"
              >
                <FaGoogle className="text-red-500" />
                Continue with Google
              </button>

              {/* Signup */}
              <p className="text-sm text-center text-gray-600">
                Don’t have an account?{" "}
                <Link to="/signup" className="text-[#157759] font-medium">
                  Sign Up
                </Link>
              </p>
            </form>
          )}

          {/* Logged In */}
          {user && (
            <div className="flex flex-col items-center space-y-4">
              <img
                className="w-16 h-16 rounded-full border"
                src={
                  user.photoURL ||
                  "https://i.ibb.co/sdP0yB6x/images.jpg"
                }
                alt=""
                referrerPolicy="no-referrer"
              />
              <p className="text-sm text-gray-700">{user.email}</p>
              <p className="font-medium">{user.displayName}</p>

              <button
                onClick={handleLogOut}
                className="w-full py-2 rounded-xl
                bg-[#157759] text-white"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Right: Info */}
      <div className="flex-1 px-8 py-10 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
          Welcome Back 👋
        </h1>
        <p className="mt-4 text-gray-600 text-lg leading-relaxed">
          Sign in to access your dashboard, manage bookings, and stay connected
          with everything you need — all in one place.
        </p>
      </div>
    </div>
  </MyContainar>
</section>

  );
};

export default Signin;
