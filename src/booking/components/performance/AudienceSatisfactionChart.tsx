import { ChartContainer } from "@/booking/components/ui/chart";
import { CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { event: "Event 1", rating: 4.3 },
  { event: "Event 2", rating: 4.5 },
  { event: "Event 3", rating: 4.2 },
  { event: "Event 4", rating: 4.7 },
  { event: "Event 5", rating: 4.4 },
  { event: "Event 6", rating: 4.8 },
  { event: "Event 7", rating: 4.6 },
  { event: "Event 8", rating: 4.3 },
  { event: "Event 9", rating: 4.5 },
  { event: "Event 10", rating: 4.9 },
];

export function AudienceSatisfactionChart() {
  const avgRating = data.reduce((sum, item) => sum + item.rating, 0) / data.length;
  
  return (
    <ChartContainer 
      className="w-full h-full"
      config={{
        rating: { theme: { light: "#8B5CF6", dark: "#8B5CF6" } },
        average: { theme: { light: "#F59E0B", dark: "#F59E0B" } },
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart 
          data={data} 
          margin={{ top: 10, right: 30, left: 10, bottom: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis 
            dataKey="event" 
            axisLine={false} 
            tickLine={false}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false}
            domain={[3.5, 5]}
            tickCount={4}
          />
          <Tooltip 
            formatter={(value) => [`${value}/5`, "Rating"]}
            contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0" }}
          />
          <ReferenceLine 
            y={avgRating} 
            stroke="var(--color-average)" 
            strokeDasharray="3 3" 
            label={{ 
              value: `Avg: ${avgRating.toFixed(1)}`, 
              position: 'right',
              fill: "var(--color-average)",
              fontSize: 12
            }} 
          />
          <Line 
            type="monotone" 
            dataKey="rating" 
            stroke="var(--color-rating)" 
            strokeWidth={2} 
            dot={{ r: 4 }} 
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
