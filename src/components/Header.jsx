import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/Auth.context";
import { useGlobal } from "../contexts/Site.context";
import Deleware from "../assets/DelawarelogonoBG.png"

const Header = ({ hideLogoutButton }) => {
  const { globalVar } = useGlobal();
  const { isAuthed, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    logout();
    navigate("/login");
  };

  const handleLogoClick = () => {
    console.log("Current siteId:", globalVar);
    if (globalVar) {
      navigate("/home");
    }
  };

  return (
    <header
      data-cy="top-bar"
      className="flex items-center justify-between h-16 px-8 text-white shadow-lg"
      style={{ backgroundColor: '#c42828' }}
    >
      <div data-cy="delaware-logo" className="text-2xl font-bold transition-transform hover:scale-105">
        <img
          src={Deleware}
          alt="Delaware Logo"
          className="h-12 cursor-pointer"
          onClick={handleLogoClick}
          draggable="false"
        />
      </div>

      <nav className="flex items-center justify-center flex-grow space-x-8 mx-6">
        <button
          onClick={() => navigate('/selectsite')}
          className="px-4 py-2 text-white transition-all duration-200 border-b-2 border-transparent hover:border-white font-medium whitespace-nowrap text-lg"
          data-cy="select-site"
        >
          Select Site
        </button>

        {globalVar && (
          <>
            <button
              onClick={() => navigate('/machinelist')}
              className="px-4 py-2 text-white transition-all duration-200 border-b-2 border-transparent hover:border-white font-medium whitespace-nowrap text-lg"
              data-cy="machine-list"
            >
              Machine List
            </button>

            <button
              onClick={() => navigate('/kpi')}
              className="px-4 py-2 text-white transition-all duration-200 border-b-2 border-transparent hover:border-white font-medium whitespace-nowrap text-lg"
              data-cy="kpis"
            >
              KPIs
            </button>
          </>
        )}
      </nav>

      {isAuthed && !hideLogoutButton && (
        <button
          data-cy="logout-button"
          className="bg-white text-red-500 border-2 border-transparent px-6 py-2 rounded-md font-bold cursor-pointer text-sm transition-all duration-200 hover:bg-red-50 hover:border-white"
          onClick={handleLogoutClick}
        >
          Logout
        </button>
      )}
    </header>
  );
};

export default Header;