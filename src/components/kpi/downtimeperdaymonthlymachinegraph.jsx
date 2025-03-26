import { useEffect, useState } from "react"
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
import { fetchMachineUptime } from "../../api/kpi"

const getRandomColor = () => {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

const DowntimePerMonthMachineGraph = (props) => {
  const [chartData, setChartData] = useState([]);
  const [selectedMachines, setSelectedMachines] = useState([]);
  const [loading, setLoading] = useState(true);
  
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
      try {
        setLoading(true);
        const selectedSiteString = localStorage.getItem('selectedSite');
        const selectedSite = selectedSiteString ? JSON.parse(selectedSiteString) : { id: 1 };
        const downtimeData = await fetchMachineUptime(selectedSite.id, true); // true for downtime
        
        console.log("Raw downtime data:", downtimeData);
        
        if (!downtimeData || Object.keys(downtimeData).length === 0) {
          setLoading(false);
          return;
        }
        
        const dateMap = {};
        
        // Process each machine's data
        Object.keys(downtimeData).forEach(machine => {
          if (Array.isArray(downtimeData[machine])) {
            downtimeData[machine].forEach(record => {
              if (record && record.date) {
                // Format date consistently
                const date = new Date(record.date).toLocaleDateString();
                
                // Initialize date entry if it doesn't exist
                if (!dateMap[date]) {
                  dateMap[date] = { day: date };
                }
                
                // Store downtime in minutes
                const downtimeSeconds = Number(record.downtime) || 0;
                
                dateMap[date][machine] = Math.floor(downtimeSeconds / 60); // Convert to minutes for display
              }
            });
          }
        });
        
        // Convert to array and sort by date
        const newChartData = Object.values(dateMap).sort(
          (a, b) => new Date(a.day) - new Date(b.day)
        );
        
        console.log("Processed chart data:", newChartData);
        
        if (newChartData.length > 0) {
          setChartData(newChartData);
        }
      } catch (error) {
        console.error('Error fetching downtime data:', error);
      } finally {
        setLoading(false);
      }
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
      <CardHeader data-cy="downtime-graph-header">
        <CardTitle data-cy="downtime-graph-title">Machine downtime per day</CardTitle>
        <CardDescription data-cy="downtime-graph-description">Past 7 days</CardDescription>
      </CardHeader>
      <CardContent data-cy="downtime-graph-content">
        {loading ? (
          <div className="text-center text-gray-500 my-4">
            Loading downtime data...
          </div>
        ) : chartData.length === 0 ? (
          <div className="text-center text-gray-500 my-4">
            No downtime data available
          </div>
        ) : (
          <>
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
            <ChartContainer config={chartConfig} data-cy="downtime-chart-container">
              <LineChart
                accessibilityLayer
                data={chartData}
                margin={{
                  left: 24,
                  right: 24,
                  top: 5,
                  bottom: 5
                }}
                data-cy="downtime-line-chart"
                height={300}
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
                  data-cy="downtime-chart-x-axis"
                />
                <YAxis 
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  label={{ value: 'Minutes', angle: -90, position: 'insideLeft' }}
                  domain={['dataMin * 0.9', 'dataMax * 1.05']} // Adjust to use more chart space
                />
                <ChartTooltip 
                  cursor={false} 
                  content={
                    <ChartTooltipContent
                      formatter={(value, name) => {
                        const machineConfig = chartConfig[name];
                        return [
                          <div
                            key={`${name}-tooltip`}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                            }}
                          >
                            <span
                              style={{
                                backgroundColor: machineConfig.color,
                                width: '12px',
                                height: '12px',
                                display: 'inline-block',
                                marginRight: '8px',
                              }}
                            ></span>
                            <span>{`${machineConfig.label} ${value} minutes`}</span>
                          </div>,
                          '',
                        ];
                      }}
                    />
                  }
                />
                {getMachineKeys()
                  .filter(machine => selectedMachines.includes(machine))
                  .map(machine => (
                    <Line
                      key={machine}
                      dataKey={machine}
                      type="monotone"
                      stroke={chartConfig[machine].color}
                      strokeWidth={2}
                      dot={false}
                      animationDuration={500}
                      data-cy={`downtime-chart-line-${machine.replace(/\s+/g, '-').toLowerCase()}`}
                    />
                ))}
              </LineChart>
            </ChartContainer>
          </>
        )}
      </CardContent>
    </Card>
  )
}

export default DowntimePerMonthMachineGraph;