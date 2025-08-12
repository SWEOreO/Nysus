
import { ChartContainer } from "@/booking/components/ui/chart";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  { name: "18-24", value: 35 },
  { name: "25-34", value: 30 },
  { name: "35-44", value: 18 },
  { name: "45+", value: 17 },
];

const COLORS = ["#8B5CF6", "#4ECB71", "#F59E0B", "#EF4444"];

export function AttendanceDemographicsChart() {
  return (
    <ChartContainer
      className="w-full h-full"
      config={{
        group1: { theme: { light: "#8B5CF6", dark: "#8B5CF6" } },
        group2: { theme: { light: "#4ECB71", dark: "#4ECB71" } },
        group3: { theme: { light: "#F59E0B", dark: "#F59E0B" } },
        group4: { theme: { light: "#EF4444", dark: "#EF4444" } },
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => [`${value}%`, "Percentage"]}
            contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0" }}
          />
          <Legend
            layout="horizontal"
            verticalAlign="bottom"
            align="center"
            iconType="circle"
            iconSize={8}
          />
        </PieChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
