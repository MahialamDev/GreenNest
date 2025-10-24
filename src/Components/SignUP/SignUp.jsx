import React, { useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import MyContainar from "../../Layouts/MyContainar";
import {
  createUserWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "../../Firebase/Firebase.config";
import { toast } from "react-toastify";
import { AuthContext } from "../../Contex/AuthContex";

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
    <MyContainar
      className={"min-h-lvh flex items-center justify-center text-black"}
    >
      <div className="hero py-5 bg-[#ADDBC7] flex items-center md:flex-row flex-col-reverse min-h-[70vh] justify-center gap-4 h-full shadow-2xl rounded-xl">
        {/* Left Side: SignUp Form */}
        <div className="flex-1 h-full p-2">
          <form
            onSubmit={handleSingUp}
            className="p-5 w-full md:max-w-[350px] mx-auto space-y-4 bg-base-100 shadow rounded-md"
          >
            <h1 className="text-center font-semibold text-2xl ">
              Please Sign Up
            </h1>
            <div className="w-full">
              <label htmlFor="" className="w-full text-sm ">
                Name
              </label>
              <input type="text" name="name" className="input" />
            </div>
            <div className="w-full">
              <label htmlFor="" className="w-full text-sm ">
                Photo Url
              </label>
              <input type="text" name="photo" className="input" />
            </div>
            <div className="w-full">
              <label htmlFor="" className="w-full text-sm ">
                Email
              </label>
              <input type="text" name="email" className="input" />
            </div>
            <div className="w-full relative">
              <label htmlFor="" className="w-full text-sm ">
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
              <Link to="/signin">
                Already have an account?{" "}
                <span className="text-[#157759]">Sign In</span>
              </Link>
            </div>
            <div className="w-full">
              <input
                type="submit"
                value="Sign Up"
                className="btn w-full bg-[#157759] text-white"
              />
            </div>
          </form>
        </div>

        <div className="flex-1 h-full flex flex-col space-y-5 px-5">
          <div className="max-w-2xl mx-auto px-4 py-12 text-center md:text-left">
            <h1 className="font-extrabold md:text-5xl text-4xl text-gray-900 leading-tight">
              Join Our Community <br /> and Unlock New Possibilities
            </h1>
            <p className="mt-4 text-gray-700 text-lg md:text-xl leading-relaxed">
              Create your account today and gain access to exclusive features,
              helpful resources, and a supportive community ready to help you
              grow. Sign up now and start your journey!
            </p>
          </div>
        </div>
      </div>
    </MyContainar>
  );
};

export default SignUp;
