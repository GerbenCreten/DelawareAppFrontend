import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/Auth.context";
import { useGlobal } from "../contexts/Site.context";
import Deleware from "../assets/DelawarelogonoBG.png";

const Header = ({ hideLogoutButton }) => {
  const { site, setSite } = useGlobal();
  const { isAuthed, logout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogoutClick = () => {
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
      className="
        flex items-center justify-between
        h-16 px-8
        bg-white text-black
        border-b-2 border-gray-400
        shadow-xl
      "
    >
      {/* Logo + Current Site Label */}
      <div className="flex items-center">
        <div data-cy="delaware-logo" className="text-2xl font-bold mr-6">
          <img
            src={Deleware}
            alt="Delaware Logo"
            className="h-12 cursor-pointer select-none"
            onClick={handleLogoClick}
            draggable="false"
          />
        </div>
        {site && (
          <span
            className="
              text-xl font-medium text-black
              relative top-[2px]
            "
          >
            Current site: {site.name}
          </span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex items-center space-x-8 ml-6">
        {isAuthed && (
          <>
            <button
              onClick={() => navigate("/selectsite")}
              className={`
                px-4 py-2 border-b-2 border-transparent
                text-black transition-all duration-200
                ${
                  location.pathname === "/selectsite"
                    ? "border-red-600 text-red-600"
                    : "hover:text-red-600 hover:underline"
                }
                font-medium whitespace-nowrap text-xl
              `}
              data-cy="select-site"
            >
              Select Site
            </button>

            {site && (
              <>
                <button
                  onClick={() => navigate("/machinelist")}
                  className={`
                    px-4 py-2 border-b-2 border-transparent
                    text-black transition-all duration-200
                    ${
                      location.pathname === "/machinelist"
                        ? "border-red-600 text-red-600"
                        : "hover:text-red-600 hover:underline"
                    }
                    font-medium whitespace-nowrap text-xl
                  `}
                  data-cy="machine-list"
                >
                  Machine List
                </button>

                <button
                  onClick={() => navigate("/kpi")}
                  className={`
                    px-4 py-2 border-b-2 border-transparent
                    text-black transition-all duration-200
                    ${
                      location.pathname === "/kpi"
                        ? "border-red-600 text-red-600"
                        : "hover:text-red-600 hover:underline"
                    }
                    font-medium whitespace-nowrap text-xl
                  `}
                  data-cy="kpis"
                >
                  KPIs
                </button>
              </>
            )}
          </>
        )}
      </nav>

      {/* Logout + User Circle */}
      {isAuthed && !hideLogoutButton && (
        <div className="flex items-center space-x-8">
          <button
            data-cy="logout-button"
            onClick={handleLogoutClick}
            className="
              px-4 py-2 border-b-2 border-transparent
              text-black transition-all duration-200
              hover:text-red-600 hover:underline
              font-medium whitespace-nowrap text-xl
            "
          >
            Logout
          </button>
          <div
            className="
              w-12 h-12 bg-black text-white rounded-full
              flex items-center justify-center
              text-2xl font-semibold select-none cursor-pointer
            "
          >
            {user?.name?.charAt(0) ?? "?"}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
