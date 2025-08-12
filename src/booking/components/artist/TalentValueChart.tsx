"use client";

import { ChartContainer } from "@/booking/components/ui/chart";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/booking/components/ui/card";

// Sample data for TalentValueIndex history
const createTalentValueData = (currentValue: number, history: number[]) => {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  return history.map((value, index) => ({
    month: months[index],
    value: value
  }));
};

interface TalentValueChartProps {
  currentValue: number;
  history: number[];
}

export function TalentValueChart({ currentValue, history }: TalentValueChartProps) {
  const data = createTalentValueData(currentValue, history);
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Talent Value Index (TVI)</CardTitle>
      </CardHeader>
      <CardContent className="h-[300px]">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between mb-6">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <div className="text-4xl font-bold">{currentValue}</div>
            <div className="text-sm text-muted-foreground">Current TVI Score</div>
          </div>
          <div className="text-center bg-secondary/50 rounded-lg px-4 py-2">
            <span className="text-sm font-medium">
              {currentValue > history[0] 
                ? `+${Math.round(((currentValue - history[0]) / history[0]) * 100)}%` 
                : `${Math.round(((currentValue - history[0]) / history[0]) * 100)}%`
              }
            </span>
            <div className="text-xs text-muted-foreground">6-Month Change</div>
          </div>
        </div>
        
        <ChartContainer 
          className="w-full h-[200px]"
          config={{
            value: { theme: { light: "#8B5CF6", dark: "#8B5CF6" } },
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart 
              data={data} 
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
              <XAxis 
                dataKey="month" 
                axisLine={false} 
                tickLine={false}
              />
              <YAxis 
                domain={[Math.min(...history) - 5, Math.max(...history) + 5]} 
                axisLine={false} 
                tickLine={false}
              />
              <Tooltip
                formatter={(value) => [value, "TVI"]}
                contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0" }}
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="var(--color-value)" 
                strokeWidth={2}
                dot={{ r: 4, fill: "var(--color-value)" }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
