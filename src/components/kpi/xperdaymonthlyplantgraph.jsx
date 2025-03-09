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
  { day: "Day 1", "Site A": 186, "Site B": 80, "Site C": 120, "Site D": 120 },
  { day: "Day 2", "Site A": 305, "Site B": 200, "Site C": 150, "Site D": 120 },
  { day: "Day 3", "Site A": 237, "Site B": 120, "Site C": 190 },
  { day: "Day 4", "Site A": 73, "Site B": 190 },
  { day: "Day 5", "Site A": 209, "Site B": 130, "Site C": 170 },
  { day: "Day 6", "Site A": 214, "Site B": 140, "Site C": 160 },
  { day: "Day 7", "Site A": 160, "Site C": 200 },
]

const getRandomColor = () => {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

// Get all site keys (excluding the "day" key)
const getSiteKeys = () => {
  if (chartData.length === 0) return [];
  return Object.keys(chartData[0]).filter(key => key !== "day");
}

// Generate chart config dynamically based on available sites
const generateChartConfig = () => {
  const config = {};
  getSiteKeys().forEach(site => {
    config[site] = {
      label: site,
      color: getRandomColor(),
    };
  });
  return config;
}

const chartConfig = generateChartConfig();

const XPerDayMonthlyPlantGraph = (props) => {
  return (
    <Card {...props}>
      <CardHeader data-cy="site-graph-header">
        <CardTitle data-cy="site-graph-title">Site production per day</CardTitle>
        <CardDescription data-cy="site-graph-description">Past 7 days</CardDescription>
      </CardHeader>
      <CardContent data-cy="site-graph-content">
        <ChartContainer config={chartConfig} data-cy="site-chart-container">
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
            data-cy="site-line-chart"
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              data-cy="site-chart-x-axis"
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            {getSiteKeys().map(site => (
              <Line
                key={site}
                dataKey={site}
                type="monotone"
                stroke={chartConfig[site].color}
                strokeWidth={2}
                dot={false}
                data-cy={`site-chart-line-${site.replace(/\s+/g, '-').toLowerCase()}`}
              />
            ))}
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

export default XPerDayMonthlyPlantGraph;