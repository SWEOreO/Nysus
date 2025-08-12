import { Card, CardContent, CardHeader, CardTitle } from "@/booking/components/ui/card";
import { ChartContainer } from "@/booking/components/ui/chart";
import { Legend, PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, Tooltip } from "recharts";

const data = [
  { season: "Winter", electronic: 60, hiphop: 50, pop: 75, rock: 65, rb: 55 },
  { season: "Spring", electronic: 80, hiphop: 75, pop: 70, rock: 60, rb: 65 },
  { season: "Summer", electronic: 95, hiphop: 90, pop: 80, rock: 70, rb: 75 },
  { season: "Fall", electronic: 75, hiphop: 85, pop: 75, rock: 60, rb: 70 },
];

export function SeasonalTrendsChart() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>Seasonal Trends</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[200px] w-full">
          <ChartContainer 
            config={{
              electronic: { theme: { light: "#4ECB71", dark: "#4ECB71" } },
              hiphop: { theme: { light: "#65B8FF", dark: "#65B8FF" } },
              pop: { theme: { light: "#F7B955", dark: "#F7B955" } },
              rock: { theme: { light: "#9975E2", dark: "#9975E2" } },
              rb: { theme: { light: "#F25757", dark: "#F25757" } },
            }}
          >
            <RadarChart cx="50%" cy="50%" outerRadius={70} data={data}>
              <PolarGrid />
              <PolarAngleAxis dataKey="season" tick={{ fontSize: 10, fill: '#888' }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tickFormatter={(value) => `${value}%`} />
              <Radar 
                name="Electronic" 
                dataKey="electronic" 
                stroke="var(--color-electronic)" 
                fill="var(--color-electronic)" 
                fillOpacity={0.2} 
              />
              <Radar 
                name="Hip Hop" 
                dataKey="hiphop" 
                stroke="var(--color-hiphop)" 
                fill="var(--color-hiphop)" 
                fillOpacity={0.2} 
              />
              <Radar 
                name="Pop" 
                dataKey="pop" 
                stroke="var(--color-pop)" 
                fill="var(--color-pop)" 
                fillOpacity={0.2} 
              />
              <Radar 
                name="Rock" 
                dataKey="rock" 
                stroke="var(--color-rock)" 
                fill="var(--color-rock)" 
                fillOpacity={0.2} 
              />
              <Radar 
                name="R&B" 
                dataKey="rb" 
                stroke="var(--color-rb)" 
                fill="var(--color-rb)" 
                fillOpacity={0.2} 
              />
              <Tooltip 
                formatter={(value) => [`${value}%`, '']} 
                labelStyle={{ fontWeight: 'bold' }}
                contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
              />
              <Legend 
                iconType="circle" 
                iconSize={8} 
                wrapperStyle={{ fontSize: 9, bottom: -5 }}
              />
            </RadarChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
