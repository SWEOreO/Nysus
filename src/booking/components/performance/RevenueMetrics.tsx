import { Badge } from "@/booking/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/booking/components/ui/card";
import { DollarSignIcon, PercentIcon, TicketIcon, TrendingUpIcon } from "lucide-react";
import { ArtistRevenueChart } from "./ArtistRevenueChart";
import { RevenueSourcesChart } from "./RevenueSourcesChart";
import { RevenueTimeSeriesChart } from "./RevenueTimeSeriesChart";

export function RevenueMetrics() {
  return (
    <div className="space-y-6">
      {/* Key Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Gross Revenue</CardTitle>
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
            <CardTitle className="text-sm font-medium">Avg. Ticket Price</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-2xl font-bold">$58.50</div>
                <div className="flex items-center mt-1">
                  <Badge variant="success" className="text-xs mr-1">+3.2%</Badge>
                  <span className="text-xs text-muted-foreground">vs last quarter</span>
                </div>
              </div>
              <TicketIcon className="h-8 w-8 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Profit Margin</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-2xl font-bold">32.4%</div>
                <div className="flex items-center mt-1">
                  <Badge variant="success" className="text-xs mr-1">+1.8%</Badge>
                  <span className="text-xs text-muted-foreground">vs last quarter</span>
                </div>
              </div>
              <PercentIcon className="h-8 w-8 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Revenue Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-2xl font-bold">15.3%</div>
                <div className="flex items-center mt-1">
                  <Badge variant="success" className="text-xs mr-1">+2.1%</Badge>
                  <span className="text-xs text-muted-foreground">vs last quarter</span>
                </div>
              </div>
              <TrendingUpIcon className="h-8 w-8 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Revenue Sources Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Revenue by Source</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <RevenueSourcesChart />
          </div>
        </CardContent>
      </Card>
      
      {/* Monthly Revenue Chart */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Revenue Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <RevenueTimeSeriesChart />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Top Revenue Generating Artists</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ArtistRevenueChart />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
