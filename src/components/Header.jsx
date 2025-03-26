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


  if (!user && isAuthed) {
    return <div>Loading...</div>;
  }

  return (
    <header
      data-cy="top-bar"
      className="
        w-full
        flex flex-wrap items-center justify-between
        py-4 px-8
        bg-white text-black
        border-b-2 border-gray-400
        shadow-xl
      "
    >
      <div className="flex items-center space-x-6 mb-2 md:mb-0">
        <div data-cy="delaware-logo" className="text-2xl font-bold">
          <img
            src={Deleware}
            alt="Delaware Logo"
            className="h-12"
            draggable="false"
          />
        </div>
        {site && (
          <span className="text-xl font-medium text-black">
            Current site: {site.name}
          </span>
        )}
      </div>

      <nav
        className="
          flex flex-wrap items-center
          space-x-4 md:space-x-8
          mb-2 md:mb-0
        "
      >
        {isAuthed && (
          <>
            {user && user.role && user.role.toLowerCase() !== "admin" && (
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
            )}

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

                {user &&
                  user.role &&
                  user.role.toLowerCase() === "manager" && (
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
                  )}
              </>
            )}
          </>
        )}
      </nav>

      {isAuthed && !hideLogoutButton && (
        <div className="flex items-center space-x-6">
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
