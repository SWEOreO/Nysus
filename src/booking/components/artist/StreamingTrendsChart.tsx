import { ChartContainer } from "@/booking/components/ui/chart";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

// Sample streaming data for multiple platforms
const data = [
  { month: "Jan", spotify: 1.2, apple: 0.8, amazon: 0.5 },
  { month: "Feb", spotify: 1.5, apple: 0.9, amazon: 0.6 },
  { month: "Mar", spotify: 1.8, apple: 1.1, amazon: 0.7 },
  { month: "Apr", spotify: 2.3, apple: 1.4, amazon: 0.9 },
  { month: "May", spotify: 2.9, apple: 1.7, amazon: 1.2 },
  { month: "Jun", spotify: 3.5, apple: 2.0, amazon: 1.5 },
];

export function StreamingTrendsChart() {
  return (
    <ChartContainer 
      className="w-full h-[350px]"
      config={{
        spotify: { theme: { light: "#1DB954", dark: "#1DB954" }, label: "Spotify" },
        apple: { theme: { light: "#FC3C44", dark: "#FC3C44" }, label: "Apple Music" },
        amazon: { theme: { light: "#00A8E1", dark: "#00A8E1" }, label: "Amazon Music" },
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart 
          data={data} 
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
          <XAxis 
            dataKey="month" 
            axisLine={false} 
            tickLine={false}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false}
            tickFormatter={(value) => `${value}M`}
          />
          <Tooltip 
            formatter={(value) => [`${value}M`, ""]}
            contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0" }}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="spotify" 
            name="Spotify" 
            stroke="var(--color-spotify)" 
            strokeWidth={2}
            dot={{ r: 4, fill: "var(--color-spotify)" }}
            activeDot={{ r: 6 }}
          />
          <Line 
            type="monotone" 
            dataKey="apple" 
            name="Apple Music" 
            stroke="var(--color-apple)" 
            strokeWidth={2}
            dot={{ r: 4, fill: "var(--color-apple)" }}
            activeDot={{ r: 6 }}
          />
          <Line 
            type="monotone" 
            dataKey="amazon" 
            name="Amazon Music" 
            stroke="var(--color-amazon)" 
            strokeWidth={2}
            dot={{ r: 4, fill: "var(--color-amazon)" }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
