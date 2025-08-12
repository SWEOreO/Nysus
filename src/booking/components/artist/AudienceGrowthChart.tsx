import { ChartContainer } from "@/booking/components/ui/chart";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

// Sample audience growth data
const createAudienceData = () => {
  return [
    { month: "Jan", followers: 120000 },
    { month: "Feb", followers: 150000 },
    { month: "Mar", followers: 190000 },
    { month: "Apr", followers: 250000 },
    { month: "May", followers: 320000 },
    { month: "Jun", followers: 405000 },
  ];
};

export function AudienceGrowthChart() {
  const data = createAudienceData();
  
  return (
    <ChartContainer 
      className="w-full h-[200px]"
      config={{
        followers: { theme: { light: "#3B82F6", dark: "#3B82F6" } },
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart 
          data={data} 
          margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
        >
          <defs>
            <linearGradient id="colorFollowers" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-followers)" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="var(--color-followers)" stopOpacity={0.1}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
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
            formatter={(value) => [`${Number(value).toLocaleString()}`, "Followers"]}
            contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0" }}
          />
          <Area 
            type="monotone" 
            dataKey="followers" 
            stroke="var(--color-followers)" 
            fillOpacity={1}
            fill="url(#colorFollowers)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
