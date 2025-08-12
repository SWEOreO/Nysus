import { ChartContainer } from "@/booking/components/ui/chart";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

// Sample price history data
const createPriceData = () => {
  return [
    { month: "Jan", price: 18000 },
    { month: "Feb", price: 19500 },
    { month: "Mar", price: 20000 },
    { month: "Apr", price: 21500 },
    { month: "May", price: 23000 },
    { month: "Jun", price: 25000 },
  ];
};

export function PriceHistoryChart() {
  const data = createPriceData();
  
  return (
    <ChartContainer 
      className="w-full h-[200px]"
      config={{
        price: { theme: { light: "#22C55E", dark: "#22C55E" } },
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart 
          data={data} 
          margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
        >
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-price)" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="var(--color-price)" stopOpacity={0.1}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
          <XAxis 
            dataKey="month" 
            axisLine={false} 
            tickLine={false}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false}
            tickFormatter={(value) => `$${value / 1000}k`}
          />
          <Tooltip 
            formatter={(value) => [`$${Number(value).toLocaleString()}`, "Price"]}
            contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0" }}
          />
          <Area 
            type="monotone" 
            dataKey="price" 
            stroke="var(--color-price)" 
            fillOpacity={1}
            fill="url(#colorPrice)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
