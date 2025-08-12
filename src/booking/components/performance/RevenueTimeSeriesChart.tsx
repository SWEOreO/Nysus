
import { ChartContainer } from "@/booking/components/ui/chart";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { month: "Jan", revenue: 72000 },
  { month: "Feb", revenue: 84000 },
  { month: "Mar", revenue: 93000 },
  { month: "Apr", revenue: 87000 },
  { month: "May", revenue: 102000 },
  { month: "Jun", revenue: 115000 },
  { month: "Jul", revenue: 125000 },
  { month: "Aug", revenue: 112000 },
  { month: "Sep", revenue: 98000 },
  { month: "Oct", revenue: 108000 },
  { month: "Nov", revenue: 118000 },
  { month: "Dec", revenue: 130000 },
];

export function RevenueTimeSeriesChart() {
  return (
    <ChartContainer 
      className="w-full h-full"
      config={{
        revenue: { theme: { light: "#8B5CF6", dark: "#8B5CF6" } },
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart 
          data={data} 
          margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis 
            dataKey="month" 
            axisLine={false} 
            tickLine={false}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false}
            tickFormatter={(value) => `$${value / 1000}k`}
          />
          <Tooltip 
            formatter={(value) => [`$${(value as number).toLocaleString()}`, "Revenue"]}
            contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0" }}
          />
          <Line 
            type="monotone" 
            dataKey="revenue" 
            stroke="var(--color-revenue)" 
            strokeWidth={2} 
            dot={{ r: 3 }} 
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
