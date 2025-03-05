import React from "react";
import {
  useNavigate, useLocation
} from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const location = useLocation(); // Gebruik useLocation om state op te halen
  const selectedSite = location.state?.site || "No Site Selected"; // Ophalen van de doorgegeven site


  const handleKpiClick = () => {
    console.log("KPI's clicked!");
  };

  const handleMachineListClick = () => {
    navigate("/machinelist");
  };

  const handleLogoutClick = () => {
    console.log("Logout clicked!");
  };

  return (
    <div className="flex flex-col w-full h-screen bg-white">
      <header data-cy="top-bar" className="flex items-center justify-between h-16 px-5 bg-red-500 text-white">
        <div data-cy="delaware-text" className="text-2xl font-bold">delaware</div>
        <button
          data-cy="logout-button"
          className="bg-white text-red-500 border-2 border-red-500 px-4 py-2 rounded-md font-bold cursor-pointer text-lg hover:bg-gray-100"
          onClick={handleLogoutClick}
        >
          Logout
        </button>
      </header>

      <div
        data-cy="selected-site"
        className="w-full text-center text-2xl font-bold"
      >
        Selected Site: <span className="text-red-500">{selectedSite}</span>
      </div>


      <div className="flex flex-1 justify-center items-center gap-8">
        <div
          data-cy="card-kpi"
          className="w-44 h-44 flex flex-col items-center justify-center bg-red-500 text-white rounded-lg shadow-md cursor-pointer transition-colors duration-200 hover:bg-red-600"
          onClick={handleKpiClick}
        >
          <div className="text-4xl mb-2">📈</div>
          <div className="text-lg font-lato">KPI's</div>
        </div>

        <div
          data-cy="card-machine-list"
          className="w-44 h-44 flex flex-col items-center justify-center bg-red-500 text-white rounded-lg shadow-md cursor-pointer transition-colors duration-200 hover:bg-red-600"
          onClick={handleMachineListClick}
        >
          <div className="text-4xl mb-2">🤖</div>
          <div className="text-lg font-lato">MachineList</div>
        </div>
      </div>
    </div>
  );
};

export default Home;
