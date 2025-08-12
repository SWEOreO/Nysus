
import { ChartContainer } from "@/booking/components/ui/chart";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { 
    platform: "Instagram", 
    mentions: 8500,
    engagements: 120000
  },
  { 
    platform: "Twitter", 
    mentions: 4200,
    engagements: 65000
  },
  { 
    platform: "TikTok", 
    mentions: 1800,
    engagements: 95000
  },
  { 
    platform: "Facebook", 
    mentions: 1300,
    engagements: 42000
  },
];

export function SocialMediaEngagementChart() {
  return (
    <ChartContainer 
      className="w-full h-full"
      config={{
        mentions: { theme: { light: "#8B5CF6", dark: "#8B5CF6" } },
        engagements: { theme: { light: "#C4B5FD", dark: "#C4B5FD" } },
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart 
          data={data} 
          margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
          layout="vertical"
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={false} />
          <XAxis 
            type="number"
            axisLine={false} 
            tickLine={false}
            tickFormatter={(value) => `${value / 1000}k`}
          />
          <YAxis 
            type="category"
            dataKey="platform" 
            axisLine={false} 
            tickLine={false}
          />
          <Tooltip 
            formatter={(value, name) => {
              return [`${(value as number).toLocaleString()}`, name === "mentions" ? "Mentions" : "Engagements"];
            }}
            contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0" }}
          />
          <Bar 
            dataKey="mentions" 
            name="Mentions"
            fill="var(--color-mentions)" 
            radius={[0, 0, 0, 0]} 
            barSize={10}
          />
          <Bar 
            dataKey="engagements" 
            name="Engagements"
            fill="var(--color-engagements)" 
            radius={[0, 0, 0, 0]} 
            barSize={10}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
