
import { Badge } from "@/booking/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/booking/components/ui/card";
import { CalendarIcon, UserCheckIcon, UserIcon, UsersIcon } from "lucide-react";
import { AttendanceDemographicsChart } from "./AttendanceDemographicsChart";
import { AttendanceTrendChart } from "./AttendanceTrendChart";
import { OccupancyRateChart } from "./OccupancyRateChart";

export function AttendanceMetrics() {
  return (
    <div className="space-y-6">
      {/* Key Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-2xl font-bold">208,450</div>
                <div className="flex items-center mt-1">
                  <Badge variant="success" className="text-xs mr-1">+8.2%</Badge>
                  <span className="text-xs text-muted-foreground">vs last quarter</span>
                </div>
              </div>
              <UsersIcon className="h-8 w-8 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Avg. Attendance Per Event</CardTitle>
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
              <UserIcon className="h-8 w-8 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Occupancy Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-2xl font-bold">76.8%</div>
                <div className="flex items-center mt-1">
                  <Badge variant="success" className="text-xs mr-1">+3.5%</Badge>
                  <span className="text-xs text-muted-foreground">vs last quarter</span>
                </div>
              </div>
              <UserCheckIcon className="h-8 w-8 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">No-Show Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-2xl font-bold">4.2%</div>
                <div className="flex items-center mt-1">
                  <Badge variant="success" className="text-xs mr-1">-0.8%</Badge>
                  <span className="text-xs text-muted-foreground">vs last quarter</span>
                </div>
              </div>
              <CalendarIcon className="h-8 w-8 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Attendance Charts */}
      <Card>
        <CardHeader>
          <CardTitle>Attendance Trends</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <AttendanceTrendChart />
          </div>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Occupancy Rate by Venue Type</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <OccupancyRateChart />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Attendance Demographics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <AttendanceDemographicsChart />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
