
import { ChartContainer } from "@/booking/components/ui/chart";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { name: "Q1", thisYear: 840000, lastYear: 720000 },
  { name: "Q2", thisYear: 1020000, lastYear: 860000 },
  { name: "Q3", thisYear: 1150000, lastYear: 930000 },
  { name: "Q4", thisYear: 1300000, lastYear: 1050000 },
];

export function PerformanceComparisonChart() {
  return (
    <ChartContainer 
      className="w-full h-full"
      config={{
        thisYear: { theme: { light: "#8B5CF6", dark: "#8B5CF6" } },
        lastYear: { theme: { light: "#D1D5DB", dark: "#6B7280" } },
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart 
          data={data} 
          margin={{ top: 20, right: 30, left: 20, bottom: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false}
            tickFormatter={(value) => `$${value / 1000}k`}
          />
          <Tooltip 
            formatter={(value) => [`$${(value as number).toLocaleString()}`, ""]}
            contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0" }}
          />
          <Legend 
            iconType="circle" 
            iconSize={8}
          />
          <Bar 
            dataKey="thisYear" 
            name="This Year" 
            fill="var(--color-thisYear)" 
            radius={[4, 4, 0, 0]} 
            barSize={20}
          />
          <Bar 
            dataKey="lastYear" 
            name="Last Year" 
            fill="var(--color-lastYear)" 
            radius={[4, 4, 0, 0]} 
            barSize={20}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
