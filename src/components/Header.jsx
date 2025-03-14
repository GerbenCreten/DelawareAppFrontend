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
      className="flex items-center justify-between h-16 px-5 text-white"
      style={{ backgroundColor: '#c42828' }}
    >
      <div data-cy="delaware-logo" className="text-2xl font-bold">
        <img
          src={Deleware}
          alt="Delaware Logo"
          className="h-10 cursor-pointer"
          onClick={handleLogoClick}
          draggable="false"
        />
      </div>
      {isAuthed && !hideLogoutButton && (
        <button
          data-cy="logout-button"
          className="bg-white text-red-500 border-2 border-red-500 px-4 py-2 rounded-md font-bold cursor-pointer text-lg hover:bg-gray-100"
          onClick={handleLogoutClick}
        >
          Logout {globalVar && `(${globalVar})`}
        </button>
      )}
    </header>
  );
};

export default Header;