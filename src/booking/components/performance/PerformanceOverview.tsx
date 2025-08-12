import { Badge } from "@/booking/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/booking/components/ui/card";
import { CalendarIcon, DollarSignIcon, SparklesIcon, UsersIcon } from "lucide-react";
import { PerformanceComparisonChart } from "./PerformanceComparisonChart";
import { PerformanceTrendChart } from "./PerformanceTrendChart";
import { VenuePerformanceChart } from "./VenuePerformanceChart";

export function PerformanceOverview() {
  return (
    <div className="space-y-6">
      {/* Key Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-2xl font-bold">$1.2M</div>
                <div className="flex items-center mt-1">
                  <Badge variant="success" className="text-xs mr-1">+12%</Badge>
                  <span className="text-xs text-muted-foreground">vs last quarter</span>
                </div>
              </div>
              <DollarSignIcon className="h-8 w-8 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-2xl font-bold">248</div>
                <div className="flex items-center mt-1">
                  <Badge variant="success" className="text-xs mr-1">+8%</Badge>
                  <span className="text-xs text-muted-foreground">vs last quarter</span>
                </div>
              </div>
              <CalendarIcon className="h-8 w-8 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Avg. Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-2xl font-bold">842</div>
                <div className="flex items-center mt-1">
                  <Badge variant="success" className="text-xs mr-1">+5%</Badge>
                  <span className="text-xs text-muted-foreground">vs last quarter</span>
                </div>
              </div>
              <UsersIcon className="h-8 w-8 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Engagement Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-2xl font-bold">78.3%</div>
                <div className="flex items-center mt-1">
                  <Badge variant="success" className="text-xs mr-1">+3.2%</Badge>
                  <span className="text-xs text-muted-foreground">vs last quarter</span>
                </div>
              </div>
              <SparklesIcon className="h-8 w-8 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Charts Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Performance Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <PerformanceTrendChart />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Revenue by Venue Type</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <VenuePerformanceChart />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>YoY Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <PerformanceComparisonChart />
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Top Performers Table */}
      <Card>
        <CardHeader>
          <CardTitle>Top Performing Events</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium">Event</th>
                  <th className="text-left py-3 px-4 font-medium">Venue</th>
                  <th className="text-left py-3 px-4 font-medium">Date</th>
                  <th className="text-left py-3 px-4 font-medium">Revenue</th>
                  <th className="text-left py-3 px-4 font-medium">Attendance</th>
                  <th className="text-left py-3 px-4 font-medium">Rating</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-muted/50">
                  <td className="py-3 px-4">Electric Dreams Festival</td>
                  <td className="py-3 px-4">Starlight Arena</td>
                  <td className="py-3 px-4">Jun 15, 2023</td>
                  <td className="py-3 px-4">$128,450</td>
                  <td className="py-3 px-4">3,200</td>
                  <td className="py-3 px-4">4.8/5</td>
                </tr>
                <tr className="border-b hover:bg-muted/50">
                  <td className="py-3 px-4">Maya Stellar Tour</td>
                  <td className="py-3 px-4">Harmony Hall</td>
                  <td className="py-3 px-4">May 22, 2023</td>
                  <td className="py-3 px-4">$96,320</td>
                  <td className="py-3 px-4">2,400</td>
                  <td className="py-3 px-4">4.7/5</td>
                </tr>
                <tr className="border-b hover:bg-muted/50">
                  <td className="py-3 px-4">Rhythm & Blues Night</td>
                  <td className="py-3 px-4">Blue Note Club</td>
                  <td className="py-3 px-4">Jul 8, 2023</td>
                  <td className="py-3 px-4">$78,150</td>
                  <td className="py-3 px-4">1,200</td>
                  <td className="py-3 px-4">4.9/5</td>
                </tr>
                <tr className="border-b hover:bg-muted/50">
                  <td className="py-3 px-4">Acoustic Sessions</td>
                  <td className="py-3 px-4">Melody Lounge</td>
                  <td className="py-3 px-4">Aug 12, 2023</td>
                  <td className="py-3 px-4">$64,900</td>
                  <td className="py-3 px-4">850</td>
                  <td className="py-3 px-4">4.6/5</td>
                </tr>
                <tr className="hover:bg-muted/50">
                  <td className="py-3 px-4">Synthwave Summer</td>
                  <td className="py-3 px-4">Neon Garden</td>
                  <td className="py-3 px-4">Jul 29, 2023</td>
                  <td className="py-3 px-4">$58,700</td>
                  <td className="py-3 px-4">1,100</td>
                  <td className="py-3 px-4">4.5/5</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
