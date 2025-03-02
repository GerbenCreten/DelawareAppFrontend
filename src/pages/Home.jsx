import React from 'react';
import '../styles/Home.css';

const Home = () => {
  const handleKpiClick = () => {
    console.log("KPI's clicked!");
  };

  const handleMachineListClick = () => {
    console.log("MachineList clicked!");
  };

  return (
    <div className="home-page">
      <header className="top-bar">
        <div className="delaware-text">delaware</div>
        <button className="logout-button">Logout</button>
      </header>

      <div className="cards-container">
        <div className="card" onClick={handleKpiClick}>
          <div className="card-icon">📈</div>
          <div className="card-label">KPI's</div>
        </div>

        <div className="card" onClick={handleMachineListClick}>
          <div className="card-icon">🤖</div>
          <div className="card-label">MachineList</div>
        </div>
      </div>
    </div>
  );
}

export default Home;