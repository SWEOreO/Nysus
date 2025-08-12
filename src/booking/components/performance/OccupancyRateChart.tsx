
import { ChartContainer } from "@/booking/components/ui/chart";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { type: "Arenas", rate: 72 },
  { type: "Theaters", rate: 81 },
  { type: "Clubs", rate: 85 },
  { type: "Festivals", rate: 68 },
];

export function OccupancyRateChart() {
  return (
    <ChartContainer 
      className="w-full h-full"
      config={{
        rate: { theme: { light: "#8B5CF6", dark: "#8B5CF6" } },
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart 
          data={data} 
          margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis 
            dataKey="type" 
            axisLine={false} 
            tickLine={false}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false}
            tickFormatter={(value) => `${value}%`}
            domain={[0, 100]}
          />
          <Tooltip 
            formatter={(value) => [`${value}%`, "Occupancy Rate"]}
            contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0" }}
          />
          <Bar 
            dataKey="rate" 
            fill="var(--color-rate)" 
            radius={[4, 4, 0, 0]} 
            barSize={40}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
