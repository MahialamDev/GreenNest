import { Link, NavLink } from "react-router";
import { AuthContext } from "../../Contex/AuthContex";
import MyLink from "../MyLinks/MyLink";
import { useContext } from "react";
import { signOut } from "firebase/auth";
import { toast } from "react-toastify";
import { auth } from "../../Firebase/Firebase.config";
import { FadeLoader, MoonLoader } from "react-spinners";
import { FiUserPlus, FiLogIn } from "react-icons/fi";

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
            className="menu menu-sm dropdown-content bg-[#0F2B20] border border-green-100 py-4 rounded-box z-1 mt-3 w-52 p-2 shadow text-xl"
          >
            {" "}
            {links}
          </ul>
        </div>

        <Link className="btn btn-ghost text-xl bg-transparent border-none outline-none">
          🍃 GreenNest
        </Link>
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
                  className="w-full h-full object-cover border-2 border-[#22C55E] rounded-full"
                  src={
                    user?.photoURL || "https://i.ibb.co.com/sdP0yB6x/images.jpg"
                  }
                  alt=""
                />{" "}
              </p>
            </button>

            <ul
              className="dropdown dropdown-end menu w-56 rounded-2xl bg-[#E6F7E7]/95 shadow-lg backdrop-blur-md text-[#157759] border border-[#CDE9CD]"
              popover="auto"
              id="popover-1"
              style={{ positionAnchor: "--anchor-1" }}
            >
              <div className="flex flex-col items-center space-y-4 p-4">
                <div className="flex flex-col items-center">
                  <img
                    className="border-2 border-[#157759] object-cover w-16 h-16 mx-auto rounded-full shadow-sm hover:scale-105 transition-transform duration-300"
                    src={
                      user.photoURL || "https://i.ibb.co/sdP0yB6x/images.jpg"
                    }
                    alt="User"
                    referrerPolicy="no-referrer"
                  />
                  <p className="text-sm font-medium mt-2 flex items-center gap-1">
                    <span className="text-[#157759]/80 font-semibold text-[18px]">
                      {user.displayName || "Unknown"}
                    </span>
                  </p>
                  <p className="text-sm flex items-center gap-1">
                    <span className="text-gray-700">{user.email}</span>
                  </p>
                </div>

                <button
                  onClick={handleLogOut}
                  className="w-full py-2 rounded-xl bg-[#157759] hover:bg-[#125c45] text-white font-semibold shadow-md transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {/* <FaSignOutAlt /> */}
                  Log Out
                </button>
              </div>
            </ul>
          </div>
        ) : (
          <div className="flex items-center gap-4">
  {/* Register */}
  <Link to="/signup" className="hidden md:inline-block">
    <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-accent 
      text-accent font-medium transition-all duration-300
      hover:bg-accent hover:text-white hover:shadow-lg hover:scale-105">
      <FiUserPlus className="text-lg" />
      Register
    </button>
  </Link>

  {/* Login */}
  <Link to="/signin">
    <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent 
      text-white font-medium transition-all duration-300
      hover:shadow-lg hover:scale-105 active:scale-95">
      <FiLogIn className="text-lg" />
      Login
    </button>
  </Link>
</div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
