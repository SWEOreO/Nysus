import { Card, CardContent, CardHeader, CardTitle } from "@/booking/components/ui/card";
import { ChartContainer } from "@/booking/components/ui/chart";
import { Area, AreaChart, CartesianGrid, Legend, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { month: "Jan", electronic: 320, hiphop: 280, pop: 250, rock: 200, rb: 230 },
  { month: "Feb", electronic: 310, hiphop: 290, pop: 260, rock: 195, rb: 235 },
  { month: "Mar", electronic: 340, hiphop: 305, pop: 270, rock: 190, rb: 245 },
  { month: "Apr", electronic: 380, hiphop: 320, pop: 290, rock: 210, rb: 265 },
  { month: "May", electronic: 440, hiphop: 350, pop: 310, rock: 230, rb: 280 },
  { month: "Jun", electronic: 520, hiphop: 410, pop: 350, rock: 240, rb: 320 },
  { month: "Jul", electronic: 580, hiphop: 450, pop: 380, rock: 250, rb: 340 },
  { month: "Aug", electronic: 610, hiphop: 480, pop: 400, rock: 260, rb: 360 },
  { month: "Sep", electronic: 550, hiphop: 460, pop: 370, rock: 245, rb: 330 },
  { month: "Oct", electronic: 480, hiphop: 420, pop: 340, rock: 220, rb: 300 },
  { month: "Nov", electronic: 450, hiphop: 390, pop: 320, rock: 210, rb: 280 },
  { month: "Dec", electronic: 520, hiphop: 420, pop: 350, rock: 230, rb: 310 }
];

export function GenrePerformanceChart() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>Genre Performance</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[400px] w-full">
          <ChartContainer 
            config={{
              electronic: { theme: { light: "#4ECB71", dark: "#4ECB71" } },
              hiphop: { theme: { light: "#65B8FF", dark: "#65B8FF" } },
              pop: { theme: { light: "#F7B955", dark: "#F7B955" } },
              rock: { theme: { light: "#9975E2", dark: "#9975E2" } },
              rb: { theme: { light: "#F25757", dark: "#F25757" } },
            }}
          >
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                {[
                  { key: "electronic", color: "#4ECB71" },
                  { key: "hiphop", color: "#65B8FF" },
                  { key: "pop", color: "#F7B955" },
                  { key: "rock", color: "#9975E2" },
                  { key: "rb", color: "#F25757" }
                ].map((item) => (
                  <linearGradient key={item.key} id={`gradient-${item.key}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={item.color} stopOpacity={0.6} />
                    <stop offset="95%" stopColor={item.color} stopOpacity={0.1} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis 
                dataKey="month" 
                tick={{ fontSize: 12 }} 
                axisLine={false} 
                tickLine={false}
              />
              <YAxis 
                tick={{ fontSize: 12 }} 
                axisLine={false} 
                tickLine={false}
                domain={[0, 650]}
                tickFormatter={(value) => value.toString()}
              />
              <Tooltip 
                formatter={(value) => [value, '']} 
                labelStyle={{ fontWeight: 'bold' }}
                contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
              />
              <Legend 
                iconType="circle" 
                iconSize={10} 
                wrapperStyle={{ fontSize: 12, bottom: 0 }}
              />
              <Area 
                type="monotone" 
                dataKey="electronic" 
                name="Electronic" 
                stroke="var(--color-electronic)" 
                fillOpacity={1}
                fill="url(#gradient-electronic)"
                strokeWidth={2}
              />
              <Area 
                type="monotone" 
                dataKey="hiphop" 
                name="Hip Hop" 
                stroke="var(--color-hiphop)" 
                fillOpacity={1}
                fill="url(#gradient-hiphop)"
                strokeWidth={2}
              />
              <Area 
                type="monotone" 
                dataKey="pop" 
                name="Pop" 
                stroke="var(--color-pop)" 
                fillOpacity={1}
                fill="url(#gradient-pop)"
                strokeWidth={2}
              />
              <Area 
                type="monotone" 
                dataKey="rock" 
                name="Rock" 
                stroke="var(--color-rock)" 
                fillOpacity={1}
                fill="url(#gradient-rock)"
                strokeWidth={2}
              />
              <Area 
                type="monotone" 
                dataKey="rb" 
                name="R&B" 
                stroke="var(--color-rb)" 
                fillOpacity={1}
                fill="url(#gradient-rb)"
                strokeWidth={2}
              />
            </AreaChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
