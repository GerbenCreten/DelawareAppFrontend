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

const chartData = [
  { day: "Month 1", "Machine A": 186, "Machine B": 80, "Machine C": 120, "Machine D": 120 },
  { day: "Month 2", "Machine A": 305, "Machine B": 200, "Machine C": 150, "Machine D": 120 },
  { day: "Month 3", "Machine A": 237, "Machine B": 120, "Machine C": 190 },
  { day: "Month 4", "Machine A": 73, "Machine B": 190 },
  { day: "Month 5", "Machine A": 209, "Machine B": 130, "Machine C": 170 },
  { day: "Month 6", "Machine A": 214, "Machine B": 140, "Machine C": 160 },
  { day: "Month 7", "Machine A": 160, "Machine C": 200 },
]

const getRandomColor = () => {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

// Get all Machine keys (excluding the "day" key)
const getMachineKeys = () => {
  if (chartData.length === 0) return [];
  return Object.keys(chartData[0]).filter(key => key !== "day");
}

// Generate chart config dynamically based on available Machines
const generateChartConfig = () => {
  const config = {};
  getMachineKeys().forEach(Machine => {
    config[Machine] = {
      label: Machine,
      color: getRandomColor(),
    };
  });
  return config;
}

const chartConfig = generateChartConfig();

const DowntimePerMonthMachineGraph = (props) => {
  return (
    <Card {...props}>
      <CardHeader data-cy="downtime-graph-header">
        <CardTitle data-cy="downtime-graph-title">Machine downtime per month</CardTitle>
        <CardDescription data-cy="downtime-graph-description">Past 7 months</CardDescription>
      </CardHeader>
      <CardContent data-cy="downtime-graph-content">
        <ChartContainer config={chartConfig} data-cy="downtime-chart-container">
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
            data-cy="downtime-line-chart"
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              data-cy="downtime-chart-x-axis"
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
                data-cy={`downtime-chart-line-${machine.replace(/\s+/g, '-').toLowerCase()}`}
              />
            ))}
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

export default DowntimePerMonthMachineGraph;