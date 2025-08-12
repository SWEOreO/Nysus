import { ChartContainer } from "@/booking/components/ui/chart";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { name: "Maya Stellar", revenue: 180000 },
  { name: "Neon Pulse", revenue: 150000 },
  { name: "Echo Valley", revenue: 120000 },
  { name: "Synth Collective", revenue: 95000 },
  { name: "Midnight Rhythm", revenue: 85000 }
];

export function ArtistRevenueChart() {
  return (
    <ChartContainer 
      className="w-full h-full"
      config={{
        revenue: { theme: { light: "#8B5CF6", dark: "#8B5CF6" } },
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart 
          data={data} 
          layout="vertical" 
          margin={{ top: 10, right: 10, left: 100, bottom: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={false} />
          <XAxis 
            type="number" 
            axisLine={false} 
            tickLine={false}
            tickFormatter={(value) => `$${value / 1000}k`}
          />
          <YAxis 
            type="category" 
            dataKey="name" 
            axisLine={false} 
            tickLine={false}
          />
          <Tooltip 
            formatter={(value) => [`$${(value as number).toLocaleString()}`, "Revenue"]}
            contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0" }}
          />
          <Bar 
            dataKey="revenue" 
            fill="var(--color-revenue)" 
            radius={[0, 4, 4, 0]} 
            barSize={20}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
