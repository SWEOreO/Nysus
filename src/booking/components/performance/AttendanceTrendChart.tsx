
import { ChartContainer } from "@/booking/components/ui/chart";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { month: "Jan", attendance: 12000 },
  { month: "Feb", attendance: 14000 },
  { month: "Mar", attendance: 16000 },
  { month: "Apr", attendance: 15000 },
  { month: "May", attendance: 17000 },
  { month: "Jun", attendance: 19000 },
  { month: "Jul", attendance: 21000 },
  { month: "Aug", attendance: 18000 },
  { month: "Sep", attendance: 16500 },
  { month: "Oct", attendance: 18000 },
  { month: "Nov", attendance: 19500 },
  { month: "Dec", attendance: 22000 },
];

export function AttendanceTrendChart() {
  return (
    <ChartContainer 
      className="w-full h-full"
      config={{
        attendance: { theme: { light: "#8B5CF6", dark: "#8B5CF6" } },
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart 
          data={data} 
          margin={{ top: 10, right: 30, left: 10, bottom: 10 }}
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
            tickFormatter={(value) => `${value / 1000}k`}
          />
          <Tooltip 
            formatter={(value) => [`${(value as number).toLocaleString()}`, "Attendees"]}
            contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0" }}
          />
          <Area 
            type="monotone" 
            dataKey="attendance" 
            stroke="var(--color-attendance)" 
            fill="var(--color-attendance)" 
            fillOpacity={0.2} 
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
