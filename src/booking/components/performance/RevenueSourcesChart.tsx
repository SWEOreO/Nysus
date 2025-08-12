
import { ChartContainer } from "@/booking/components/ui/chart";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { 
    name: "Ticket Sales", 
    primary: 680000, 
    secondary: 120000, 
    total: 800000 
  },
  { 
    name: "Merchandise", 
    primary: 180000, 
    secondary: 40000, 
    total: 220000 
  },
  { 
    name: "Food & Beverage", 
    primary: 90000, 
    secondary: 30000, 
    total: 120000 
  },
  { 
    name: "Sponsorships", 
    primary: 50000, 
    secondary: 10000, 
    total: 60000 
  },
];

export function RevenueSourcesChart() {
  return (
    <ChartContainer 
      className="w-full h-full"
      config={{
        primary: { theme: { light: "#8B5CF6", dark: "#8B5CF6" } },
        secondary: { theme: { light: "#C4B5FD", dark: "#C4B5FD" } },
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
            formatter={(value, name) => {
              return [`$${(value as number).toLocaleString()}`, name === "primary" ? "Primary Sales" : "Secondary Sales"];
            }}
            contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0" }}
          />
          <Legend 
            payload={[
              { value: "Primary Sales", type: "square", color: "var(--color-primary)" },
              { value: "Secondary Sales", type: "square", color: "var(--color-secondary)" }
            ]}
          />
          <Bar 
            dataKey="primary" 
            stackId="a" 
            fill="var(--color-primary)" 
            radius={[4, 4, 0, 0]} 
          />
          <Bar 
            dataKey="secondary" 
            stackId="a" 
            fill="var(--color-secondary)" 
            radius={[0, 0, 4, 4]} 
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
