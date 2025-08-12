import { Badge } from "@/booking/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/booking/components/ui/card";
import { HeartIcon, MessageSquareIcon, ShareIcon, SparklesIcon } from "lucide-react";
import { AudienceSatisfactionChart } from "./AudienceSatisfactionChart";
import { SocialMediaEngagementChart } from "./SocialMediaEngagementChart";

export function EngagementMetrics() {
  return (
    <div className="space-y-6">
      {/* Key Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Overall Engagement Rate</CardTitle>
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
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Audience Satisfaction</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-2xl font-bold">4.6/5</div>
                <div className="flex items-center mt-1">
                  <Badge variant="success" className="text-xs mr-1">+0.2</Badge>
                  <span className="text-xs text-muted-foreground">vs last quarter</span>
                </div>
              </div>
              <HeartIcon className="h-8 w-8 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Social Media Mentions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-2xl font-bold">15.8K</div>
                <div className="flex items-center mt-1">
                  <Badge variant="success" className="text-xs mr-1">+24%</Badge>
                  <span className="text-xs text-muted-foreground">vs last quarter</span>
                </div>
              </div>
              <ShareIcon className="h-8 w-8 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Fan Interactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-2xl font-bold">8.4K</div>
                <div className="flex items-center mt-1">
                  <Badge variant="success" className="text-xs mr-1">+18%</Badge>
                  <span className="text-xs text-muted-foreground">vs last quarter</span>
                </div>
              </div>
              <MessageSquareIcon className="h-8 w-8 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Engagement Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Social Media Engagement</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <SocialMediaEngagementChart />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Audience Satisfaction Ratings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <AudienceSatisfactionChart />
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Feedback Table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Audience Feedback</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium">Event</th>
                  <th className="text-left py-3 px-4 font-medium">Date</th>
                  <th className="text-left py-3 px-4 font-medium">Rating</th>
                  <th className="text-left py-3 px-4 font-medium">Feedback</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-muted/50">
                  <td className="py-3 px-4">Electric Dreams Festival</td>
                  <td className="py-3 px-4">Jun 15, 2023</td>
                  <td className="py-3 px-4">
                    <div className="flex">
                      <HeartIcon className="w-4 h-4 fill-red-500 text-red-500" />
                      <HeartIcon className="w-4 h-4 fill-red-500 text-red-500" />
                      <HeartIcon className="w-4 h-4 fill-red-500 text-red-500" />
                      <HeartIcon className="w-4 h-4 fill-red-500 text-red-500" />
                      <HeartIcon className="w-4 h-4 fill-red-500 text-red-500" />
                    </div>
                  </td>
                  <td className="py-3 px-4">"Amazing experience, best festival of the year!"</td>
                </tr>
                <tr className="border-b hover:bg-muted/50">
                  <td className="py-3 px-4">Maya Stellar Tour</td>
                  <td className="py-3 px-4">May 22, 2023</td>
                  <td className="py-3 px-4">
                    <div className="flex">
                      <HeartIcon className="w-4 h-4 fill-red-500 text-red-500" />
                      <HeartIcon className="w-4 h-4 fill-red-500 text-red-500" />
                      <HeartIcon className="w-4 h-4 fill-red-500 text-red-500" />
                      <HeartIcon className="w-4 h-4 fill-red-500 text-red-500" />
                      <HeartIcon className="w-4 h-4 text-red-500" />
                    </div>
                  </td>
                  <td className="py-3 px-4">"Incredible performance, sound quality could be better"</td>
                </tr>
                <tr className="border-b hover:bg-muted/50">
                  <td className="py-3 px-4">Rhythm & Blues Night</td>
                  <td className="py-3 px-4">Jul 8, 2023</td>
                  <td className="py-3 px-4">
                    <div className="flex">
                      <HeartIcon className="w-4 h-4 fill-red-500 text-red-500" />
                      <HeartIcon className="w-4 h-4 fill-red-500 text-red-500" />
                      <HeartIcon className="w-4 h-4 fill-red-500 text-red-500" />
                      <HeartIcon className="w-4 h-4 fill-red-500 text-red-500" />
                      <HeartIcon className="w-4 h-4 fill-red-500 text-red-500" />
                    </div>
                  </td>
                  <td className="py-3 px-4">"Perfect atmosphere and amazing talent, will come back!"</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
