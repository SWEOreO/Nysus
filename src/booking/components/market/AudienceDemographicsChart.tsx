import { Card, CardContent, CardHeader, CardTitle } from "@/booking/components/ui/card";
import { ChartContainer } from "@/booking/components/ui/chart";
import { Bar, BarChart, CartesianGrid, Legend, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { age: "18-24", electronic: 35, hiphop: 42, pop: 30, rock: 18, rb: 28 },
  { age: "25-34", electronic: 45, hiphop: 38, pop: 35, rock: 25, rb: 32 },
  { age: "35-44", electronic: 15, hiphop: 12, pop: 22, rock: 28, rb: 25 },
  { age: "45+", electronic: 5, hiphop: 8, pop: 13, rock: 29, rb: 15 },
];

export function AudienceDemographicsChart() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>Audience Demographics</CardTitle>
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
            <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
              <XAxis 
                type="number"
                tick={{ fontSize: 10 }} 
                axisLine={false} 
                tickLine={false}
                domain={[0, 50]}
                tickFormatter={(value) => `${value}%`}
              />
              <YAxis 
                dataKey="age"
                type="category"
                tick={{ fontSize: 10 }} 
                axisLine={false} 
                tickLine={false}
              />
              <Tooltip 
                formatter={(value) => [`${value}%`, '']} 
                labelStyle={{ fontWeight: 'bold' }}
                contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
              />
              <Bar 
                dataKey="electronic" 
                name="Electronic" 
                fill="var(--color-electronic)" 
                radius={[0, 4, 4, 0]} 
                barSize={8}
                stackId="stack"
              />
              <Bar 
                dataKey="hiphop" 
                name="Hip Hop" 
                fill="var(--color-hiphop)" 
                radius={[0, 4, 4, 0]} 
                barSize={8}
                stackId="stack"
              />
              <Bar 
                dataKey="pop" 
                name="Pop" 
                fill="var(--color-pop)" 
                radius={[0, 4, 4, 0]} 
                barSize={8}
                stackId="stack"
              />
              <Bar 
                dataKey="rock" 
                name="Rock" 
                fill="var(--color-rock)" 
                radius={[0, 4, 4, 0]} 
                barSize={8}
                stackId="stack"
              />
              <Bar 
                dataKey="rb" 
                name="R&B" 
                fill="var(--color-rb)" 
                radius={[0, 4, 4, 0]} 
                barSize={8}
                stackId="stack"
              />
              <Legend 
                iconType="circle" 
                iconSize={8} 
                wrapperStyle={{ fontSize: 9, bottom: -5 }}
              />
            </BarChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
