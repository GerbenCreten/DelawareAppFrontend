import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/Auth.context";
import { useGlobal } from "../contexts/Site.context";
import Deleware from "../assets/DelawarelogonoBG.png";

const Header = ({ hideLogoutButton }) => {
  const { site, setSite } = useGlobal();
  const { isAuthed, logout, user  } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogoutClick = () => {
    // Clear the site from global context and logout the user
    setSite(null);
    logout();
    navigate("/login");
  };

  const handleLogoClick = () => {
    if (site && isAuthed) {
      navigate("/home");
    }
  };

  if (!user && isAuthed) {
 

    return <div>Loading...</div>;
 

  }
  return (
    <header
      data-cy="top-bar"
      className="flex items-center justify-between h-16 px-8 text-white shadow-lg bg-red-600"
    >
      <div data-cy="delaware-logo" className="text-2xl font-bold">
        <img
          src={Deleware}
          alt="Delaware Logo"
          className="h-12 cursor-pointer"
          onClick={handleLogoClick}
          draggable="false"
        />
      </div>

      <nav className="flex items-center justify-end flex-grow space-x-8 mx-6">
        {isAuthed && (
          <>
            <button
              onClick={() => navigate("/selectsite")}
              className={`px-4 py-2 text-white transition-all duration-200 border-b-2 ${
                location.pathname === "/selectsite"
                  ? "border-white"
                  : "border-transparent"
              } hover:border-white/50 font-medium whitespace-nowrap text-xl`}
              data-cy="select-site"
            >
              Select Site
            </button>

            {site && (
              <>
                <button
                  onClick={() => navigate("/machinelist")}
                  className={`px-4 py-2 text-white transition-all duration-200 border-b-2 ${
                    location.pathname === "/machinelist"
                      ? "border-white"
                      : "border-transparent"
                  } hover:border-white/50 font-medium whitespace-nowrap text-xl`}
                  data-cy="machine-list"
                >
                  Machine List
                </button>

                <button
                  onClick={() => navigate("/kpi")}
                  className={`px-4 py-2 text-white transition-all duration-200 border-b-2 ${
                    location.pathname === "/kpi"
                      ? "border-white"
                      : "border-transparent"
                  } hover:border-white/50 font-medium whitespace-nowrap text-xl`}
                  data-cy="kpis"
                >
                  KPIs
                </button>
              </>
            )}
          </>
        )}
      </nav>

      {isAuthed && !hideLogoutButton && (
        <>
        <button
          data-cy="logout-button"
          className="px-4 py-2 text-white transition-all duration-200 border-b-2 border-transparent hover:border-white/50 font-medium whitespace-nowrap text-xl"
          onClick={handleLogoutClick}
        >
          Logout
        </button>
        <div className="w-10 h-10 bg-white text-red-700 rounded-full flex items-center justify-center text-xl font-semibold


 select-none cursor-pointer">


  {user.name.charAt(0)}


</div>
        </>
      )}
       <div className="flex items-center ml-4">



</div>
    </header>
  );
};

export default Header;
