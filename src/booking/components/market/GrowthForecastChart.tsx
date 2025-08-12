
import { Card, CardContent, CardHeader, CardTitle } from "@/booking/components/ui/card";
import { ChartContainer } from "@/booking/components/ui/chart";
import { CartesianGrid, Legend, Line, LineChart, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { month: "Jan", electronic: 48, hiphop: 35, pop: 42, rock: 30, rb: 38 },
  { month: "Feb", electronic: 45, hiphop: 38, pop: 40, rock: 28, rb: 40 },
  { month: "Mar", electronic: 52, hiphop: 40, pop: 41, rock: 27, rb: 42 },
  { month: "Apr", electronic: 58, hiphop: 42, pop: 43, rock: 29, rb: 44 },
  { month: "May", electronic: 65, hiphop: 45, pop: 45, rock: 32, rb: 48 },
  { month: "Jun", electronic: 75, hiphop: 48, pop: 48, rock: 32, rb: 54 },
  { month: "Jul", electronic: 82, hiphop: 52, pop: 52, rock: 33, rb: 58 },
  { month: "Aug", electronic: 85, hiphop: 54, pop: 56, rock: 34, rb: 62 },
  { month: "Sep", electronic: 80, hiphop: 50, pop: 52, rock: 32, rb: 58 },
  { month: "Oct", electronic: 72, hiphop: 48, pop: 48, rock: 31, rb: 52 },
  { month: "Nov", electronic: 68, hiphop: 45, pop: 46, rock: 30, rb: 48 },
  { month: "Dec", electronic: 75, hiphop: 52, pop: 50, rock: 35, rb: 55 }
];

export function GrowthForecastChart() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>Growth Forecast</CardTitle>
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
            <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis 
                dataKey="month" 
                tick={{ fontSize: 10 }} 
                axisLine={false} 
                tickLine={false}
              />
              <YAxis 
                tick={{ fontSize: 10 }} 
                axisLine={false} 
                tickLine={false}
                domain={[0, 100]}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip 
                formatter={(value) => [`${value}%`, '']} 
                labelStyle={{ fontWeight: 'bold' }}
                contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
              />
              <Line 
                type="monotone" 
                dataKey="electronic" 
                name="Electronic" 
                stroke="var(--color-electronic)" 
                strokeWidth={2} 
                dot={false}
                activeDot={{ r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="hiphop" 
                name="Hip Hop" 
                stroke="var(--color-hiphop)" 
                strokeWidth={2} 
                dot={false}
                activeDot={{ r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="pop" 
                name="Pop" 
                stroke="var(--color-pop)" 
                strokeWidth={2} 
                dot={false}
                activeDot={{ r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="rock" 
                name="Rock" 
                stroke="var(--color-rock)" 
                strokeWidth={2} 
                dot={false}
                activeDot={{ r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="rb" 
                name="R&B" 
                stroke="var(--color-rb)" 
                strokeWidth={2} 
                dot={false}
                activeDot={{ r: 4 }}
              />
              <Legend 
                iconType="circle" 
                iconSize={8} 
                wrapperStyle={{ fontSize: 9, bottom: -5 }}
              />
            </LineChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
