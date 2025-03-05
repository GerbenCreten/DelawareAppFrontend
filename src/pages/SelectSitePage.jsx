import React from "react";
import SiteRow from "../components/SiteRow";

const SiteList = () => {
  const SiteData = [
    {
      Name_Site: "Aalst",
      Address: "Aalst",
      Supervisor: "John Doe",
      Number_of_machines: "80",
    },
    {
      Name_Site: "Gent",
      Address: "Gent",
      Supervisor: "John Doe",
      Number_of_machines: "80",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto mt-10 bg-white shadow-md rounded-lg border border-gray-200">
      <div className="grid grid-cols-7 items-center bg-gray-100 font-bold text-sm border-b border-gray-300 py-2 px-4">
        <div className="text-center">Name Site</div>
        <div className="text-center">Address</div>
        <div className="text-center">Supervisor</div>
        <div className="text-center">Number of Machines</div>
        <div className="text-center">Homepage</div>
      </div>
      {/* Pass the correct props here */}
      {SiteData.map((site, index) => (
        <SiteRow
          key={index} // important to add a key when using maps in React
          Name_Site={site.Name_Site}
          Address={site.Address}
          Supervisor={site.Supervisor}
          Number_of_machines={site.Number_of_machines}
        />
      ))}
    </div>
  );
};

export default SiteList;