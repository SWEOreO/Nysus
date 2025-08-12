
import { ChartContainer } from "@/booking/components/ui/chart";
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { month: "Jan", revenue: 720000, attendance: 12000, engagement: 68 },
  { month: "Feb", revenue: 840000, attendance: 14000, engagement: 72 },
  { month: "Mar", revenue: 930000, attendance: 16000, engagement: 74 },
  { month: "Apr", revenue: 870000, attendance: 15000, engagement: 73 },
  { month: "May", revenue: 1020000, attendance: 17000, engagement: 76 },
  { month: "Jun", revenue: 1150000, attendance: 19000, engagement: 78 },
  { month: "Jul", revenue: 1250000, attendance: 21000, engagement: 79 },
  { month: "Aug", revenue: 1120000, attendance: 18000, engagement: 77 },
  { month: "Sep", revenue: 980000, attendance: 16500, engagement: 75 },
  { month: "Oct", revenue: 1080000, attendance: 18000, engagement: 76 },
  { month: "Nov", revenue: 1180000, attendance: 19500, engagement: 77 },
  { month: "Dec", revenue: 1300000, attendance: 22000, engagement: 80 },
];

export function PerformanceTrendChart() {
  return (
    <ChartContainer 
      className="w-full h-full"
      config={{
        revenue: { theme: { light: "#8B5CF6", dark: "#8B5CF6" } },
        attendance: { theme: { light: "#4ECB71", dark: "#4ECB71" } },
        engagement: { theme: { light: "#F59E0B", dark: "#F59E0B" } }
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 20, right: 30, left: 30, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis 
            dataKey="month" 
            axisLine={false} 
            tickLine={false}
            tick={{ fontSize: 12 }}
          />
          <YAxis 
            yAxisId="left"
            axisLine={false} 
            tickLine={false}
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => `$${value / 1000}k`}
          />
          <YAxis 
            yAxisId="right"
            orientation="right"
            axisLine={false} 
            tickLine={false}
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => `${value / 1000}k`}
          />
          <YAxis 
            yAxisId="far-right"
            orientation="right"
            axisLine={false} 
            tickLine={false}
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip 
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="rounded-lg border bg-background p-2 shadow-sm text-xs">
                    <div className="font-bold mb-1">{label}</div>
                    <div className="grid gap-1">
                      <div className="flex items-center gap-1">
                        <div className="h-2 w-2 rounded-full bg-[#8B5CF6]" />
                        <span>Revenue: ${(payload[0].value as number).toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="h-2 w-2 rounded-full bg-[#4ECB71]" />
                        <span>Attendance: {(payload[1].value as number).toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="h-2 w-2 rounded-full bg-[#F59E0B]" />
                        <span>Engagement: {payload[2].value}%</span>
                      </div>
                    </div>
                  </div>
                );
              }
              return null;
            }}
          />
          <Legend 
            align="center" 
            verticalAlign="bottom" 
            iconType="circle" 
            iconSize={8}
          />
          <Line 
            type="monotone" 
            dataKey="revenue" 
            stroke="var(--color-revenue)" 
            strokeWidth={2} 
            dot={{ r: 3 }} 
            activeDot={{ r: 5 }} 
            yAxisId="left"
            name="Revenue"
          />
          <Line 
            type="monotone" 
            dataKey="attendance" 
            stroke="var(--color-attendance)" 
            strokeWidth={2} 
            dot={{ r: 3 }} 
            activeDot={{ r: 5 }}
            yAxisId="right" 
            name="Attendance"
          />
          <Line 
            type="monotone" 
            dataKey="engagement" 
            stroke="var(--color-engagement)" 
            strokeWidth={2} 
            dot={{ r: 3 }} 
            activeDot={{ r: 5 }}
            yAxisId="far-right"
            name="Engagement (%)"
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
