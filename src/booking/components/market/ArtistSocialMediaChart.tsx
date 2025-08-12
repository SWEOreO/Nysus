
import { ChartContainer } from "@/booking/components/ui/chart";
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

// More realistic data for the selected artists
const data = [
  { month: "Jan", instagram: 120, tiktok: 180, spotify: 90 },
  { month: "Feb", instagram: 132, tiktok: 196, spotify: 94 },
  { month: "Mar", instagram: 145, tiktok: 210, spotify: 98 },
  { month: "Apr", instagram: 178, tiktok: 252, spotify: 110 },
  { month: "May", instagram: 189, tiktok: 270, spotify: 115 },
  { month: "Jun", instagram: 215, tiktok: 304, spotify: 130 },
];

export function ArtistSocialMediaChart() {
  return (
    <ChartContainer 
      className="w-full h-full"
      config={{
        instagram: { theme: { light: "#E1306C", dark: "#E1306C" } },
        tiktok: { theme: { light: "#000000", dark: "#FFFFFF" } },
        spotify: { theme: { light: "#1DB954", dark: "#1DB954" } },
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
            tickFormatter={(value) => `${value}k`}
          />
          <Tooltip 
            formatter={(value) => [`${value}k`, ""]}
            contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0" }}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="instagram" 
            name="Instagram" 
            stroke="var(--color-instagram)" 
            strokeWidth={2}
            dot={{ r: 4, fill: "var(--color-instagram)" }}
            activeDot={{ r: 6 }}
          />
          <Line 
            type="monotone" 
            dataKey="tiktok" 
            name="TikTok" 
            stroke="var(--color-tiktok)" 
            strokeWidth={2}
            dot={{ r: 4, fill: "var(--color-tiktok)" }}
            activeDot={{ r: 6 }}
          />
          <Line 
            type="monotone" 
            dataKey="spotify" 
            name="Spotify" 
            stroke="var(--color-spotify)" 
            strokeWidth={2}
            dot={{ r: 4, fill: "var(--color-spotify)" }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
