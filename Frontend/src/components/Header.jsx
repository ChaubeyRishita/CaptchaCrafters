import "./header.css";
import logo from "../assets/logo.png";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { createSupabaseClient } from "../lib/supabase-client";

const Header = () => {
  const [openMobileMenu, setOpenMobileMenu] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const routes = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Services",
      path: "/services",
    },
    {
      name: "Docs",
      path: "/docs",
    },
    {
      name: "About",
      path: "/about",
    },
    {
      name: "Contact",
      path: "/contact",
    },
  ];

  const supabase = createSupabaseClient();

  useEffect(() => {
    const fetchUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        setIsLoggedIn(true);
      } else {
        setIsLoggedIn(false);
      }
    };
    fetchUser();
  }, [supabase]);
  return (
    <header
      id="header"
      className="flex sticky z-10 bg-gray-900/80 text-white top-0 h-20 items-center justify-between px-4 md:px-36 py-2 border-b-[5px] border-[#cc178c]"
    >
      <nav className="hidden md:flex gap-10 items-center">
        <Link
          to="#"
          className="inline-flex w-12 h-12 border-[3px] border-black rounded-full"
        >
          <img src={logo} />
        </Link>
        <ul className="flex gap-6 font-semibold">
          {routes.map((route) => (
            <li key={route.name}>
              <Link
                className={`${
                  route.path === location.pathname ? "current-route" : ""
                }`}
                to={route.path}
              >
                {route.name}
              </Link>
            </li>
          ))}
          {/* <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="#">Docs</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li> */}
        </ul>
      </nav>
      <nav className="flex md:hidden mobile-nav">
        <Menu
          className="cursor-pointer"
          onClick={() => setOpenMobileMenu(true)}
        />
        <ul
          className={`${
            openMobileMenu ? "w-1/2 -left-0" : "w-0 -z-10"
          } flex flex-col gap-6 font-semibold absolute bg-white -left-10 top-0 h-screen items-center pt-14 border-r-2 border-slate-500`}
        >
          <X
            className="absolute top-3 right-3 cursor-pointer text-black"
            onClick={() => setOpenMobileMenu(false)}
          />
          {routes.map((route) => (
            <li key={route.name}>
              <Link
                className={`${
                  route.path === location.pathname ? "current-route" : ""
                }`}
                to={route.path}
                onClick={() => setOpenMobileMenu(false)}
              >
                {route.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="auth flex gap-2">
        {
          isLoggedIn ?
          <button
              className="theme-btn bg-black text-white"
              onClick={async () =>{await supabase.auth.signOut({scope: "local"}); navigate("/login")}}
            >
              Logout
            </button>
          :
          <>
            <button
              className="!border-0 theme-btn"
              onClick={() => navigate("/sign-up")}
            >
              Sign Up
            </button>
            <button
              className="border-gray-400/80 theme-btn"
              onClick={() => navigate("/login")}
            >
              Log In
            </button>
          </>
        }
      </div>
    </header>
  );
};

export default Header;
