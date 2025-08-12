import { Card, CardContent, CardHeader, CardTitle } from "@/booking/components/ui/card";
import { ChartContainer } from "@/booking/components/ui/chart";
import { Cell, Legend, Pie, PieChart, Tooltip } from "recharts";

const data = [
  { name: "Festivals", value: 45, color: "#4ECB71" },
  { name: "Nightclubs", value: 25, color: "#65B8FF" },
  { name: "Theaters", value: 18, color: "#F7B955" },
  { name: "Arenas", value: 12, color: "#F25757" },
];

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export function MarketInsights() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>Market Insights</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[160px] w-full mb-4">
          <ChartContainer config={{}}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={renderCustomizedLabel}
                outerRadius={60}
                fill="#8884d8"
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value}%`, '']} />
              <Legend 
                iconType="circle" 
                iconSize={8} 
                layout="horizontal" 
                verticalAlign="bottom" 
                align="center"
                wrapperStyle={{ fontSize: 9, bottom: -5 }}
              />
            </PieChart>
          </ChartContainer>
        </div>
        
        <div className="space-y-4">
          <div className="p-3 bg-secondary/50 rounded-lg">
            <h4 className="font-medium text-sm mb-1">Demand Drivers</h4>
            <p className="text-xs text-muted-foreground">
              Festival season driving significant increase in Electronic and Hip Hop bookings in Q2 2023.
            </p>
          </div>
          <div className="p-3 bg-secondary/50 rounded-lg">
            <h4 className="font-medium text-sm mb-1">Market Saturation</h4>
            <p className="text-xs text-muted-foreground">
              Mid-tier venues showing signs of oversaturation in Pop genre, consider diversifying lineup.
            </p>
          </div>
          <div className="p-3 bg-secondary/50 rounded-lg">
            <h4 className="font-medium text-sm mb-1">Opportunity</h4>
            <p className="text-xs text-muted-foreground">
              Emerging R&B artists showing strong growth potential in secondary markets.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
