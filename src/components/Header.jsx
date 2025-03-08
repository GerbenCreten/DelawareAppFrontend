import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/Auth.context";

const Header = ({ hideLogoutButton }) => {
  const { isAuthed, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    logout();
    navigate("/login");
  };

  return (
    <header
      data-cy="top-bar"
      className="flex items-center justify-between h-16 px-5 bg-red-500 text-white"
    >
      <div data-cy="delaware-text" className="text-2xl font-bold">
        delaware
      </div>
      {isAuthed && !hideLogoutButton && (
        <button
          data-cy="logout-button"
          className="bg-white text-red-500 border-2 border-red-500 px-4 py-2 rounded-md font-bold cursor-pointer text-lg hover:bg-gray-100"
          onClick={handleLogoutClick}
        >
          Logout
        </button>
      )}
    </header>
  );
};

export default Header;
