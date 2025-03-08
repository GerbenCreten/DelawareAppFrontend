import React from "react";
import XPerDayPerPlant from "@/components/kpi/xperdayperplant";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import XPerDayMonthlyGraph from "@/components/kpi/xperdaymonthlygraph"

const Kpi = () => {
  // Sample KPI data for plants
  const plantData = [
    { plantName: "Plant A", amountProduced: 240, previousAmount: 220 },
    { plantName: "Plant B", amountProduced: 185, previousAmount: 195 },
    { plantName: "Plant C", amountProduced: 310, previousAmount: 280 },
    { plantName: "Plant D", amountProduced: 175, previousAmount: 190 },
  ];

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Production Dashboard</CardTitle>
            <CardDescription>
              Daily production metrics across all manufacturing plants
            </CardDescription>
          </CardHeader>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
        <XPerDayMonthlyGraph />
      </div>
    </div>
  );
};

export default Kpi;