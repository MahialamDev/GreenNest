import { Link, NavLink } from "react-router";
import { AuthContext } from "../../Contex/AuthContex";
import MyLink from "../MyLinks/MyLink";
import { useContext } from "react";
import { signOut } from "firebase/auth";
import { toast } from "react-toastify";
import { auth } from "../../Firebase/Firebase.config";
import { FadeLoader, MoonLoader } from "react-spinners";

const Navbar = () => {
  const { user, setUser, loading } = useContext(AuthContext);

  const links = (
    <>
      <li className="mr-0 md:mr-10 mb-2 md:mb-0 font-semibold text-[16px]">
        <MyLink to="/">Home</MyLink>
      </li>
      <li className="mr-0 md:mr-10 mb-2 md:mb-0 font-semibold text-[16px]">
        <MyLink to={"/plants"}>Plants</MyLink>
      </li>

      {user ? (
        <li className="mr-0 md:mr-10 mb-2 md:mb-0 font-semibold text-[16px]">
          <MyLink to={"/myprofile"}>My Profile</MyLink>
        </li>
      ) : (
        ""
      )}
    </>
  );

  const handleLogOut = () => {
    signOut(auth)
      .then(() => {
        toast("Sign Out ...!");
        setUser(null);
      })
      .catch((err) => toast(err.message));
  };

  return (
    <div className="navbar  bg-white/30 backdrop-blur-md border-b border-green-200/50 shadow-sm px-5 z-50 md:py-3 ">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {" "}
            {links}
          </ul>
        </div>

        <a className="btn btn-ghost text-xl">🍃 GreenNest</a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end">
        {loading ? (
          <MoonLoader size={20} />
        ) : user ? (
          <div>
            <button
              className="cursor-pointer"
              popoverTarget="popover-1"
              style={{ anchorName: "--anchor-1" } /* as React.CSSProperties */}
            >
              <p className="w-8 h-8 rounded-full">
                {" "}
                <img
                  className="w-full h-full  rounded-full"
                  src={
                    user?.photoURL || "https://i.ibb.co.com/sdP0yB6x/images.jpg"
                  }
                  alt=""
                />{" "}
              </p>
            </button>

            <ul
              className="dropdown dropdown-end menu w-52 rounded-box bg-base-100 shadow-sm text-black"
              popover="auto"
              id="popover-1"
              style={{ positionAnchor: "--anchor-1" }}
            >
              <div className="flex items-center flex-col space-y-4">
                <div>
                  <img
                    className="border w-[50px] h-[50px] mx-auto rounded-full mb-2"
                    src={user.photoURL || "https://i.ibb.co/sdP0yB6x/images.jpg"}
                    alt=""
                    referrerPolicy="no-referrer"
                  />
                  <p>Email : {user.email}</p>
                  <p>Name : {user.displayName}</p>
                </div>

                <button
                  onClick={handleLogOut}
                  className="btn w-full bg-[#4070F4] text-white"
                >
                  LogOut
                </button>
              </div>
            </ul>
          </div>
        ) : (
              <div>

                <Link className="mr-5 " to="/signup">
                  <button className="btn btn-outline btn-accent hover:text-white">Registar</button>
                </Link>


                <Link to="/signin">
            <button className="btn btn-accent text-white">Login</button>
                </Link>
                
                
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
