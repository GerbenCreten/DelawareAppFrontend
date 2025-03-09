import React, { useState } from "react";
import XPerDayPerPlant from "@/components/kpi/xperdayperplant";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import XPerDayMonthlyPlantGraph from "@/components/kpi/xperdaymonthlyplantgraph"
import XPerDayPerMachine from "../components/kpi/xperdaypermachine";
import XPerDayMonthlyMachineGraph from "@/components/kpi/xperdaymonthlymachinegraph"
import UptimeMachine from "@/components/kpi/uptimemachine"
import UptimePerDayMonthlyMachineGraph from "@/components/kpi/uptimeperdaymonthlymachinegraph"
import DowntimeMachine from "@/components/kpi/downtimemachine"
import DowntimePerMonthMachineGraph from "@/components/kpi/downtimeperdaymonthlymachinegraph"
import ScrapMachine from "@/components/kpi/scrapmachine"
import ScrapPerMonthMachineGraph from "@/components/kpi/scrapperdaymonthlymachinegraph"

const Kpi = () => {
  // Collapse state for each section - all collapsed by default
  const [siteProductionCollapsed, setSiteProductionCollapsed] = useState(true);
  const [machineProductionCollapsed, setMachineProductionCollapsed] = useState(true);
  const [machineUptimeCollapsed, setMachineUptimeCollapsed] = useState(true);
  const [machineDowntimeCollapsed, setMachineDowntimeCollapsed] = useState(true);
  const [machineScrapCollapsed, setMachineScrapCollapsed] = useState(true);

  // Sample KPI data for plants
  const plantData = [
    { plantName: "Plant A", amountProduced: 240, previousAmount: 220 },
    { plantName: "Plant B", amountProduced: 185, previousAmount: 195 },
    { plantName: "Plant C", amountProduced: 310, previousAmount: 280 },
    { plantName: "Plant D", amountProduced: 175, previousAmount: 190 },
  ];
  const machineData = [
    { machineName: "Machine A", amountProduced: 240, uptime: 240, previousUptime: 220, previousAmount: 220, downtime: 185, previousDowntime: 220, scrap: 240, previousScrap: 220 },
    { machineName: "Machine B", amountProduced: 185, uptime: 185, previousUptime: 220, previousAmount: 195, downtime: 240, previousDowntime: 220, scrap: 185, previousScrap: 220 },
    { machineName: "Machine C", amountProduced: 310, uptime: 310, previousUptime: 220, previousAmount: 280, downtime: 310, previousDowntime: 220, scrap: 310, previousScrap: 220 },
    { machineName: "Machine D", amountProduced: 175, uptime: 175, previousUptime: 220, previousAmount: 190, downtime: 175, previousDowntime: 220, scrap: 175, previousScrap: 220 },
  ];

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">KPI Dashboard</CardTitle>
            <CardDescription>
              Daily production metrics across all manufacturing plants
            </CardDescription>
          </CardHeader>
        </Card>
      </div>

      <div className="mb-3">
        <Card>
          <CardHeader
            className="cursor-pointer flex flex-row items-center justify-between"
            onClick={() => setSiteProductionCollapsed(!siteProductionCollapsed)}
          >
            <CardTitle className="text-2xl">Site production</CardTitle>
            <span className="text-xl transition-transform duration-200" style={{ transform: siteProductionCollapsed ? 'rotate(180deg)' : 'rotate(0deg)' }}>
              ▼
            </span>
          </CardHeader>
        </Card>
      </div>

      {!siteProductionCollapsed && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-3">
            {plantData.map((plant, index) => (
              <XPerDayPerPlant
                key={index}
                plantName={plant.plantName}
                amountProduced={plant.amountProduced}
                previousAmount={plant.previousAmount}
              />
            ))}
          </div>

          <div className="mb-6">
            <XPerDayMonthlyPlantGraph />
          </div>
        </>
      )}

      <div className="mb-3">
        <Card>
          <CardHeader
            className="cursor-pointer flex flex-row items-center justify-between"
            onClick={() => setMachineProductionCollapsed(!machineProductionCollapsed)}
          >
            <CardTitle className="text-2xl">Machine production</CardTitle>
            <span className="text-xl transition-transform duration-200" style={{ transform: machineProductionCollapsed ? 'rotate(180deg)' : 'rotate(0deg)' }}>
              ▼
            </span>
          </CardHeader>
        </Card>
      </div>

      {!machineProductionCollapsed && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-3">
            {machineData.map((machine, index) => (
              <XPerDayPerMachine
                key={index}
                machinename={machine.machineName}
                amountProduced={machine.amountProduced}
                previousAmount={machine.previousAmount}
              />
            ))}
          </div>

          <div className="mb-6">
            <XPerDayMonthlyMachineGraph />
          </div>
        </>
      )}

      <div className="mb-3">
        <Card>
          <CardHeader
            className="cursor-pointer flex flex-row items-center justify-between"
            onClick={() => setMachineUptimeCollapsed(!machineUptimeCollapsed)}
          >
            <CardTitle className="text-2xl">Machine uptime</CardTitle>
            <span className="text-xl transition-transform duration-200" style={{ transform: machineUptimeCollapsed ? 'rotate(180deg)' : 'rotate(0deg)' }}>
              ▼
            </span>
          </CardHeader>
        </Card>
      </div>

      {!machineUptimeCollapsed && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-3">
            {machineData.map((machine, index) => (
              <UptimeMachine
                key={index}
                machineName={machine.machineName}
                uptime={machine.uptime}
                previousUptime={machine.previousUptime}
              />
            ))}
          </div>

          <div className="mb-6">
            <UptimePerDayMonthlyMachineGraph />
          </div>
        </>
      )}

      <div className="mb-3">
        <Card>
          <CardHeader
            className="cursor-pointer flex flex-row items-center justify-between"
            onClick={() => setMachineDowntimeCollapsed(!machineDowntimeCollapsed)}
          >
            <CardTitle className="text-2xl">Machine downtime</CardTitle>
            <span className="text-xl transition-transform duration-200" style={{ transform: machineDowntimeCollapsed ? 'rotate(180deg)' : 'rotate(0deg)' }}>
              ▼
            </span>
          </CardHeader>
        </Card>
      </div>

      {!machineDowntimeCollapsed && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-3">
            {machineData.map((machine, index) => (
              <DowntimeMachine
                key={index}
                machineName={machine.machineName}
                downtime={machine.downtime}
                previousDowntime={machine.previousDowntime}
              />
            ))}
          </div>

          <div className="mb-6">
            <DowntimePerMonthMachineGraph />
          </div>
        </>
      )}

      <div className="mb-3">
        <Card>
          <CardHeader
            className="cursor-pointer flex flex-row items-center justify-between"
            onClick={() => setMachineScrapCollapsed(!machineScrapCollapsed)}
          >
            <CardTitle className="text-2xl">Machine Scrap per day</CardTitle>
            <span className="text-xl transition-transform duration-200" style={{ transform: machineScrapCollapsed ? 'rotate(180deg)' : 'rotate(0deg)' }}>
              ▼
            </span>
          </CardHeader>
        </Card>
      </div>

      {!machineScrapCollapsed && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-3">
            {machineData.map((machine, index) => (
              <ScrapMachine
                key={index}
                machineName={machine.machineName}
                scrap={machine.scrap}
                previousScrap={machine.previousScrap}
              />
            ))}
          </div>

          <div className="mb-6">
            <ScrapPerMonthMachineGraph />
          </div>
        </>
      )}
    </div>
  );
};

export default Kpi;