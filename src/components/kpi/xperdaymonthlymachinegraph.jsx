import { TrendingUp } from "lucide-react"
import { CartesianGrid, Line, LineChart, XAxis } from "recharts"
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
      const machineData = await fetchMachineProduction(1);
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

  const chartConfig = generateChartConfig();

  return (
    <Card {...props}>
      <CardHeader data-cy="machine-graph-header">
        <CardTitle data-cy="machine-graph-title">Machine production per day</CardTitle>
        <CardDescription data-cy="machine-graph-description">Past 7 days</CardDescription>
      </CardHeader>
      <CardContent data-cy="machine-graph-content">
        <ChartContainer config={chartConfig} data-cy="machine-chart-container">
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
            data-cy="machine-line-chart"
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              data-cy="machine-chart-x-axis"
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            {getMachineKeys().map(machine => (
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