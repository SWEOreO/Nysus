
import { ChartContainer } from "@/booking/components/ui/chart";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { month: "Jan", streams: 1.2 },
  { month: "Feb", streams: 1.8 },
  { month: "Mar", streams: 2.3 },
  { month: "Apr", streams: 3.5 },
  { month: "May", streams: 4.2 },
  { month: "Jun", streams: 5.7 },
];

export function ArtistStreamingChart() {
  return (
    <ChartContainer 
      className="w-full h-full"
      config={{
        streams: { theme: { light: "#8B5CF6", dark: "#8B5CF6" } },
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart 
          data={data} 
          margin={{ top: 20, right: 20, left: 20, bottom: 20 }}
        >
          <defs>
            <linearGradient id="colorStreams" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-streams)" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="var(--color-streams)" stopOpacity={0.1}/>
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
            tickFormatter={(value) => `${value}M`}
          />
          <Tooltip 
            formatter={(value) => [`${value}M`, "Streams"]}
            contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0" }}
          />
          <Area 
            type="monotone" 
            dataKey="streams" 
            stroke="var(--color-streams)" 
            fillOpacity={1}
            fill="url(#colorStreams)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
