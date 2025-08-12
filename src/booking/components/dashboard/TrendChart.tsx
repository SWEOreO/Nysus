import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/booking/components/ui/chart";
import { PieChart, TrendingUp } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis
} from "recharts";

const confidenceData = [
  { month: "Jan", value: 65 },
  { month: "Feb", value: 70 },
  { month: "Mar", value: 68 },
  { month: "Apr", value: 72 },
  { month: "May", value: 75 },
  { month: "Jun", value: 80 },
  { month: "Jul", value: 82 },
];

export function TrendChart() {
  return (
    <div>
      <div className="flex items-center mb-4">
        <TrendingUp className="h-5 w-5 text-primary mr-2" />
        <h3 className="text-xl font-semibold">Market Confidence Trend</h3>
      </div>
      
      <div className="h-[250px] mt-2">
        <ChartContainer
          config={{
            value: { theme: { light: "#9b87f5", dark: "#9b87f5" } },
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart 
              data={confidenceData} 
              margin={{ top: 5, right: 5, left: 0, bottom: 5 }}
            >
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#9b87f5" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#9b87f5" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.15} />
              <XAxis 
                dataKey="month"
                axisLine={false}
                tickLine={false}
                padding={{ left: 0, right: 0 }}
                tick={{ fontSize: 12 }}
              />
              <YAxis 
                domain={[60, 90]} 
                axisLine={false}
                tickLine={false}
                tickCount={4}
                padding={{ top: 0, bottom: 0 }}
                tick={{ fontSize: 12 }}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area 
                type="monotone" 
                dataKey="value" 
                name="Market Confidence" 
                stroke="#9b87f5" 
                fillOpacity={1} 
                fill="url(#colorValue)" 
                activeDot={{ r: 6 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>
      
      <div className="grid grid-cols-4 gap-6 mt-6">
        <div className="text-center">
          <div className="flex justify-center mb-2">
            <div className="bg-primary/10 p-2 rounded-full">
              <PieChart className="h-5 w-5 text-primary" />
            </div>
          </div>
          <div className="text-2xl font-bold">78.4%</div>
          <div className="text-xs text-muted-foreground">Average Confidence</div>
        </div>
        
        <div className="text-center">
          <div className="flex justify-center mb-2">
            <div className="bg-dio-success/10 p-2 rounded-full">
              <TrendingUp className="h-5 w-5 text-dio-success" />
            </div>
          </div>
          <div className="text-2xl font-bold">+17%</div>
          <div className="text-xs text-muted-foreground">YoY Growth</div>
        </div>
        
        <div className="text-center">
          <div className="flex justify-center mb-2">
            <div className="bg-dio-warning/10 p-2 rounded-full">
              <TrendingUp className="h-5 w-5 text-dio-warning" />
            </div>
          </div>
          <div className="text-2xl font-bold">92%</div>
          <div className="text-xs text-muted-foreground">Max Confidence</div>
        </div>
        
        <div className="text-center">
          <div className="flex justify-center mb-2">
            <div className="bg-dio-error/10 p-2 rounded-full">
              <TrendingUp className="h-5 w-5 text-dio-error" />
            </div>
          </div>
          <div className="text-2xl font-bold">65%</div>
          <div className="text-xs text-muted-foreground">Min Confidence</div>
        </div>
      </div>
    </div>
  );
}
