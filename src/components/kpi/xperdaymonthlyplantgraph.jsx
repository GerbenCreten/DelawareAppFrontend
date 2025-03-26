import { TrendingUp } from "lucide-react"
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"
import { useEffect, useState } from "react"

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
import { fetchSiteProduction } from "../../api/kpi"

const getRandomColor = () => {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

const XPerDayMonthlyPlantGraph = (props) => {
  const [chartData, setChartData] = useState([]);
  const [selectedSites, setSelectedSites] = useState([]);
  const [loading, setLoading] = useState(true);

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

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const siteData = await fetchSiteProduction();
        
        // Transform site data into the format expected by the chart
        const dateMap = {};
        Object.keys(siteData).forEach(site => {
          siteData[site].forEach(record => {
            const date = new Date(record.date).toLocaleDateString();
            if (!dateMap[date]) {
              dateMap[date] = { day: date };
            }
            dateMap[date][site] = record.unitsProduced;
          });
        });
        
        // Convert to array and sort by date
        const newChartData = Object.values(dateMap).sort(
          (a, b) => new Date(a.day) - new Date(b.day)
        );
        
        setChartData(newChartData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching site production data:', error);
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  // Update selected sites when chart data changes
  useEffect(() => {
    if (chartData.length > 0) {
      const allKeys = getSiteKeys();
      setSelectedSites(allKeys);
    }
  }, [chartData]);

  const chartConfig = generateChartConfig();
  const allSelected = selectedSites.length === getSiteKeys().length;

  return (
    <Card {...props}>
      <CardHeader data-cy="site-graph-header">
        <CardTitle data-cy="site-graph-title">Site production per day</CardTitle>
        <CardDescription data-cy="site-graph-description">Past 7 days</CardDescription>
      </CardHeader>
      <CardContent data-cy="site-graph-content">
        {loading ? (
          <div className="text-center py-10">Loading site production data...</div>
        ) : (
          <>
            {/* Site selection dropdown */}
            <div className="my-4">
              <details className="bg-gray-50 p-4 rounded-lg shadow-sm border border-gray-200">
                <summary className="cursor-pointer text-lg font-semibold mb-2">Select Sites</summary>
                <div>
                  <label className="block text-sm text-gray-700">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={allSelected}
                      onChange={(e) => setSelectedSites(e.target.checked ? getSiteKeys() : [])}
                    />
                    Select All
                  </label>
                </div>
                {getSiteKeys().map(site => (
                  <label key={site} className="block text-sm text-gray-700">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={selectedSites.includes(site)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedSites([...selectedSites, site])
                        } else {
                          setSelectedSites(selectedSites.filter(s => s !== site))
                        }
                      }}
                    />
                    {site}
                  </label>
                ))}
              </details>
            </div>

            <ChartContainer config={chartConfig} data-cy="site-chart-container">
              <LineChart
                accessibilityLayer
                data={chartData}
                margin={{
                  left: 24,
                  right: 24,
                  top: 5,
                  bottom: 5
                }}
                data-cy="site-line-chart"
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
                  data-cy="site-chart-x-axis"
                />
                <YAxis 
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  label={{ value: 'Units Produced', angle: -90, position: 'insideLeft' }}
                  domain={['dataMin * 0.9', 'dataMax * 1.05']} // Adjust to use more chart space
                />
                <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                {getSiteKeys().filter(site => selectedSites.includes(site)).map(site => (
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
          </>
        )}
      </CardContent>
    </Card>
  )
}

export default XPerDayMonthlyPlantGraph;