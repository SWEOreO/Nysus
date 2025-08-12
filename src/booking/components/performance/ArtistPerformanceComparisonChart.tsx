import { ChartContainer } from "@/booking/components/ui/chart";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { name: "Maya Stellar", venues: 32, events: 48, revenue: 180000 },
  { name: "Neon Pulse", venues: 28, events: 35, revenue: 150000 },
  { name: "Echo Valley", venues: 22, events: 30, revenue: 120000 },
  { name: "Synth Collective", venues: 18, events: 24, revenue: 95000 },
  { name: "Midnight Rhythm", venues: 15, events: 20, revenue: 85000 }
];

export function ArtistPerformanceComparisonChart() {
  return (
    <ChartContainer 
      className="w-full h-full"
      config={{
        venues: { theme: { light: "#8B5CF6", dark: "#8B5CF6" } },
        events: { theme: { light: "#22C55E", dark: "#22C55E" } },
        revenue: { theme: { light: "#3B82F6", dark: "#3B82F6" } },
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart 
          data={data} 
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false}
          />
          <YAxis 
            yAxisId="left"
            axisLine={false} 
            tickLine={false}
            domain={[0, 'auto']}
          />
          <YAxis 
            yAxisId="right"
            orientation="right"
            axisLine={false} 
            tickLine={false}
            domain={[0, 'auto']}
            tickFormatter={(value) => `$${value / 1000}k`}
          />
          <Tooltip 
            formatter={(value, name) => {
              if (name === 'revenue') return [`$${(value as number).toLocaleString()}`, "Revenue"];
              // Convert name to string before using string methods
              const nameStr = String(name);
              return [value, nameStr.charAt(0).toUpperCase() + nameStr.slice(1)];
            }}
            contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0" }}
          />
          <Legend />
          <Bar 
            yAxisId="left"
            dataKey="venues" 
            name="Venues" 
            fill="var(--color-venues)" 
            radius={[4, 4, 0, 0]} 
            barSize={20}
          />
          <Bar 
            yAxisId="left"
            dataKey="events" 
            name="Events" 
            fill="var(--color-events)" 
            radius={[4, 4, 0, 0]} 
            barSize={20}
          />
          <Bar 
            yAxisId="right"
            dataKey="revenue" 
            name="Revenue" 
            fill="var(--color-revenue)" 
            radius={[4, 4, 0, 0]} 
            barSize={20}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
