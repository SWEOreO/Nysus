
import { Badge } from "@/booking/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/booking/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/booking/components/ui/chart";
import { Tabs, TabsList, TabsTrigger } from "@/booking/components/ui/tabs";
import { cva } from "class-variance-authority";
import { BarChart3, PieChart as PieChartIcon, TrendingUp } from "lucide-react";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  XAxis,
  YAxis
} from "recharts";

const artists = [
  { id: 1, name: "Dua Lipa", genre: "Pop", score: 92, change: 5, trending: true, color: "#FF6B8B" },
  { id: 2, name: "Charli XCX", genre: "Dance/Electronic", score: 87, change: 12, trending: true, color: "#36A2EB" },
  { id: 3, name: "Ed Sheeran", genre: "Pop", score: 85, change: -2, trending: false, color: "#4BC0C0" },
  { id: 4, name: "Lizzo", genre: "R&B/Soul", score: 81, change: 8, trending: true, color: "#9966FF" },
  { id: 5, name: "The 1975", genre: "Alternative", score: 78, change: 3, trending: true, color: "#FF9F40" },
  { id: 6, name: "Olivia Rodrigo", genre: "Pop", score: 76, change: 15, trending: true, color: "#FFCD56" },
];

const trendingBadge = cva(
  "px-1.5 py-0.5 text-[10px] font-medium rounded",
  {
    variants: {
      variant: {
        positive: "bg-dio-success/20 text-dio-success",
        negative: "bg-dio-error/20 text-dio-error",
        neutral: "bg-muted text-muted-foreground",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  }
);

const genreData = [
  { name: "Pop", value: 42, color: "#FF6B8B" },
  { name: "Hip-Hop", value: 28, color: "#36A2EB" },
  { name: "Dance/Electronic", value: 13, color: "#4BC0C0" },
  { name: "Rock", value: 8, color: "#9966FF" },
  { name: "R&B/Soul", value: 9, color: "#FF9F40" },
];

const volumeData = [
  { name: "Jan", volume: 1200 },
  { name: "Feb", volume: 1900 },
  { name: "Mar", volume: 1500 },
  { name: "Apr", volume: 1800 },
  { name: "May", volume: 2500 },
  { name: "Jun", volume: 2100 },
];

export function ArtistTrending() {
  const [chartType, setChartType] = useState("list");

  return (
    <Card className="row-span-2 animate-fade-in stagger-animate-2">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Trending Artists
          </CardTitle>
          <Tabs defaultValue="list" className="w-[240px]" onValueChange={setChartType}>
            <TabsList className="grid grid-cols-3">
              <TabsTrigger value="list">List</TabsTrigger>
              <TabsTrigger value="genre">
                <PieChartIcon className="h-4 w-4 mr-1" />
                Genre
              </TabsTrigger>
              <TabsTrigger value="volume">
                <BarChart3 className="h-4 w-4 mr-1" />
                Volume
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>
      <CardContent>
        {chartType === "list" && (
          <div className="space-y-4">
            {artists.map((artist) => (
              <div key={artist.id} className="glassmorphism p-3 rounded-lg flex items-center justify-between hover-scale cursor-pointer">
                <div>
                  <div className="flex items-center gap-2">
                    <span 
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: artist.color }}
                    />
                    <span className="font-medium">{artist.name}</span>
                    {artist.trending && (
                      <Badge variant="outline" className="ml-2 bg-primary/10 border-primary/20">
                        Trending
                      </Badge>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{artist.genre}</div>
                </div>
                <div className="flex flex-col items-end">
                  <div className="font-bold text-lg">{artist.score}</div>
                  <div className={trendingBadge({ 
                    variant: artist.change > 0 ? "positive" : artist.change < 0 ? "negative" : "neutral"
                  })}>
                    {artist.change > 0 ? `+${artist.change}%` : `${artist.change}%`}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {chartType === "genre" && (
          <div className="h-[330px] pt-4">
            <ChartContainer
              config={{
                Pop: { color: "#FF6B8B" },
                "Hip-Hop": { color: "#36A2EB" },
                "Dance/Electronic": { color: "#4BC0C0" },
                "Rock": { color: "#9966FF" },
                "R&B/Soul": { color: "#FF9F40" },
              }}
            >
              <PieChart>
                <Pie
                  data={genreData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={90}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {genreData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent />} />
              </PieChart>
            </ChartContainer>
            <div className="flex justify-center flex-wrap gap-4 mt-4">
              {genreData.map((genre) => (
                <div key={genre.name} className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: genre.color }}
                  />
                  <span className="text-sm">{genre.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {chartType === "volume" && (
          <div className="h-[330px] pt-4">
            <ChartContainer
              config={{
                volume: { theme: { light: "#9b87f5", dark: "#9b87f5" } },
              }}
            >
              <BarChart data={volumeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar 
                  dataKey="volume" 
                  name="Booking Volume" 
                  radius={[4, 4, 0, 0]}
                  fill="url(#colorGradient)"
                >
                  <defs>
                    <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#9b87f5" stopOpacity={0.8}/>
                      <stop offset="100%" stopColor="#9b87f5" stopOpacity={0.3}/>
                    </linearGradient>
                  </defs>
                </Bar>
              </BarChart>
            </ChartContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
