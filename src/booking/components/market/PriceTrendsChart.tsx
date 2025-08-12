import { Card, CardContent, CardHeader, CardTitle } from "@/booking/components/ui/card";
import { ChartContainer } from "@/booking/components/ui/chart";
import { Bar, BarChart, CartesianGrid, Legend, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { quarter: "Q1", major: 12500, mid: 5800, small: 2200 },
  { quarter: "Q2", major: 15800, mid: 6400, small: 2600 },
  { quarter: "Q3", major: 18200, mid: 7300, small: 3100 },
  { quarter: "Q4", major: 14500, mid: 6100, small: 2500 },
];

export function PriceTrendsChart() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>Price Trends</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[200px] w-full">
          <ChartContainer 
            config={{
              major: { theme: { light: "#F25757", dark: "#F25757" } },
              mid: { theme: { light: "#65B8FF", dark: "#65B8FF" } },
              small: { theme: { light: "#4ECB71", dark: "#4ECB71" } },
            }}
          >
            <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis 
                dataKey="quarter" 
                tick={{ fontSize: 10 }} 
                axisLine={false} 
                tickLine={false}
              />
              <YAxis 
                tick={{ fontSize: 10 }} 
                axisLine={false} 
                tickLine={false}
                domain={[0, 20000]}
                tickFormatter={(value) => `$${value / 1000}k`}
              />
              <Tooltip 
                formatter={(value) => [`$${(value as number).toLocaleString()}`, '']} 
                labelStyle={{ fontWeight: 'bold' }}
                contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
              />
              <Bar 
                dataKey="major" 
                name="Major Venues" 
                fill="var(--color-major)" 
                radius={[4, 4, 0, 0]} 
                barSize={8}
              />
              <Bar 
                dataKey="mid" 
                name="Mid Venues" 
                fill="var(--color-mid)" 
                radius={[4, 4, 0, 0]} 
                barSize={8}
              />
              <Bar 
                dataKey="small" 
                name="Small Venues" 
                fill="var(--color-small)" 
                radius={[4, 4, 0, 0]} 
                barSize={8}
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
