import React from "react";
import { useNavigate } from "react-router-dom";
import { useGlobal } from "../contexts/Site.context";

const Home = () => {
  const navigate = useNavigate();
  const { site } = useGlobal();
  const selectedSite = site ? site.name : "No Site Selected";

  const handleKpiClick = () => {
    navigate("/kpi");
  };

  const handleMachineListClick = () => {
    navigate("/machinelist");
  };

  return (
    <div className="flex flex-col w-full h-screen bg-white">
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
