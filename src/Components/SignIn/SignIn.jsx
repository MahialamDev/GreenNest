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
import { FaEye, FaEyeSlash } from "react-icons/fa";
import MyContainar from "../../Layouts/MyContainar";
import { auth } from "../../Firebase/Firebase.config";
import { AuthContext } from "../../Contex/AuthContex";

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
    <MyContainar className={"min-h-lvh flex items-center justify-center text-black"}>
      <div className="hero py-5 bg-[#ADDBC7] flex items-center md:flex-row flex-col-reverse min-h-[70vh] justify-center gap-4 h-full shadow-2xl rounded-xl">
        {/* Left Side: SignIn Form */}
        <div className="flex-1 h-full">
          <div className="p-5 w-full max-w-[350px] mx-auto bg-base-100 shadow rounded-md">
            {!user && (
              <div className="p-2">
                <form onSubmit={handleSignIn} className="space-y-4">
                  <h1 className="text-center font-semibold text-2xl">
                    Please Sign In
                  </h1>

                  <div className="w-full">
                    <label htmlFor="" className="w-full text-sm">
                      Email
                    </label>
                    <input
                      ref={emailRef}
                      type="text"
                      name="email"
                      className="input"
                    />
                  </div>

                  <div className="w-full relative">
                    <label htmlFor="" className="w-full text-sm">
                      Password
                    </label>
                    <input
                      type={show ? "text" : "password"}
                      name="password"
                      className="input"
                    />
                    <div
                      className="absolute top-9 right-2 z-50"
                      onClick={() => setShow(!show)}
                    >
                      {show ? <FaEyeSlash /> : <FaEye />}
                    </div>
                  </div>

                  <div className="text-sm">
                    <button
                      type="button"
                      className="text-[#157759] cursor-pointer"
                      onClick={handleForgetPass}
                    >
                      Forget Password?
                    </button>
                  </div>

                  <div className="w-full">
                    <input
                      type="submit"
                      value="Sign In"
                      className="btn w-full bg-[#157759] text-white"
                    />
                  </div>
                </form>

                <div className="text-center font-sm text-gray-400">
                  <p className="my-2">Or</p>
                </div>

                <button
                  onClick={handleGoogleLogin}
                  className="btn w-full text-black border-[#e5e5e5]"
                >
                  <svg
                    aria-label="Google logo"
                    width="16"
                    height="16"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                  >
                    <g>
                      <path d="m0 0H512V512H0" fill="#fff"></path>
                      <path
                        fill="#34a853"
                        d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                      ></path>
                      <path
                        fill="#4285f4"
                        d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                      ></path>
                      <path
                        fill="#fbbc02"
                        d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                      ></path>
                      <path
                        fill="#ea4335"
                        d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                      ></path>
                    </g>
                  </svg>
                  Login with Google
                </button>

                <div className="mt-4 text-sm text-center">
                  <Link to="/signup">
                    Don't have an account?{" "}
                    <span className="text-[#157759]">Sign Up</span>
                  </Link>
                </div>
              </div>
            )}

            {user && (
              <div className="flex items-center flex-col space-y-4">
                <div>
                  <img
                    className="border w-[50px] h-[50px] mx-auto rounded-full mb-2"
                    src={
                      user?.photoURL ||
                      "https://i.ibb.co.com/sdP0yB6x/images.jpg"
                    }
                    alt=""
                    referrerPolicy="no-referrer"
                  />
                  <p className="text-[#157759]">Email: {user.email}</p>
                  <p className="text-[#157759]">Name: {user.displayName}</p>
                </div>

                <button
                  onClick={handleLogOut}
                  className="btn w-full bg-[#157759] text-white"
                >
                  LogOut
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Info */}
        <div className="flex-1 h-full flex flex-col space-y-5 px-5 py-10">
          <h1 className="font-extrabold md:text-5xl text-4xl leading-tight">
            Welcome Back! <br /> Sign In to Your Account
          </h1>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Access your personalized dashboard, manage your preferences, and
            connect with a supportive community. Sign in now to continue your
            journey with us.
          </p>
        </div>
      </div>
    </MyContainar>
  );
};

export default Signin;
