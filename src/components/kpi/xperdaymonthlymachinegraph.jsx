import { TrendingUp } from "lucide-react"
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { useEffect, useState } from "react"
import { fetchMachineProduction } from "../../api/kpi"

const getRandomColor = () => {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

const XPerDayMonthlyMachineGraph = (props) => {
  const [chartData, setChartData] = useState([]);
  const [selectedMachines, setSelectedMachines] = useState([]);

  const getMachineKeys = () => {
    if (chartData.length === 0) return [];
    return Object.keys(chartData[0]).filter(key => key !== "day");
  }

  const generateChartConfig = () => {
    const config = {};
    getMachineKeys().forEach(machine => {
      config[machine] = {
        label: machine,
        color: getRandomColor(),
      };
    });
    return config;
  }

  useEffect(() => {
    const fetchData = async () => {
      const selectedSiteString = localStorage.getItem('selectedSite');
      const selectedSite = selectedSiteString ? JSON.parse(selectedSiteString) : { id: 1 };
      const machineData = await fetchMachineProduction(selectedSite.id, false);
      const dateMap = {};
      Object.keys(machineData).forEach(machine => {
        machineData[machine].forEach(record => {
          const date = new Date(record.date).toLocaleDateString();
          if (!dateMap[date]) {
            dateMap[date] = { day: date };
          }
          dateMap[date][machine] = record.unitsProduced;
        });
      });
      const newChartData = Object.values(dateMap).sort(
        (a, b) => new Date(a.day) - new Date(b.day)
      );
      setChartData(newChartData);
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (chartData.length > 0) {
      const allKeys = getMachineKeys();
      setSelectedMachines(allKeys);
    }
  }, [chartData]);

  const chartConfig = generateChartConfig();
  const allSelected = selectedMachines.length === getMachineKeys().length;

  return (
    <Card {...props}>
      <CardHeader data-cy="machine-graph-header">
        <CardTitle data-cy="machine-graph-title">Machine production per day</CardTitle>
        <CardDescription data-cy="machine-graph-description">Past 7 days</CardDescription>
      </CardHeader>
      <CardContent data-cy="machine-graph-content">
        {/* Modified dropdown styling */}
        <div className="my-4">
          <details className="bg-gray-50 p-4 rounded-lg shadow-sm border border-gray-200">
            <summary className="cursor-pointer text-lg font-semibold mb-2">Select Machines</summary>
            <div>
              <label className="block text-sm text-gray-700">
                <input
                  type="checkbox"
                  className="mr-2"
                  checked={allSelected}
                  onChange={(e) => setSelectedMachines(e.target.checked ? getMachineKeys() : [])}
                />
                Select All
              </label>
            </div>
            {getMachineKeys().map(machine => (
              <label key={machine} className="block text-sm text-gray-700">
                <input
                  type="checkbox"
                  className="mr-2"
                  checked={selectedMachines.includes(machine)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedMachines([...selectedMachines, machine])
                    } else {
                      setSelectedMachines(selectedMachines.filter(m => m !== machine))
                    }
                  }}
                />
                {machine}
              </label>
            ))}
          </details>
        </div>
        <ChartContainer config={chartConfig} data-cy="machine-chart-container">
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 24,
              right: 24,
              top: 5,
              bottom: 5
            }}
            data-cy="machine-line-chart"
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              interval={0}
              padding={{ left: 30, right: 30 }}
              tick={{ fontSize: 12 }}
              data-cy="machine-chart-x-axis"
            />
            <YAxis 
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              label={{ value: 'Units Produced', angle: -90, position: 'insideLeft' }}
              domain={['dataMin * 0.9', 'dataMax * 1.05']} // Adjust to use more chart space
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            {getMachineKeys().filter(machine => selectedMachines.includes(machine)).map(machine => (
              <Line
                key={machine}
                dataKey={machine}
                type="monotone"
                stroke={chartConfig[machine].color}
                strokeWidth={2}
                dot={false}
                data-cy={`machine-chart-line-${machine.replace(/\s+/g, '-').toLowerCase()}`}
              />
            ))}
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

export default XPerDayMonthlyMachineGraph;