
import { Navbar } from "@/booking/components/layout/Navbar";
import { Sidebar } from "@/booking/components/layout/Sidebar";
import { AttendanceMetrics } from "@/booking/components/performance/AttendanceMetrics";
import { EngagementMetrics } from "@/booking/components/performance/EngagementMetrics";
import { PerformanceOverview } from "@/booking/components/performance/PerformanceOverview";
import { RevenueMetrics } from "@/booking/components/performance/RevenueMetrics";
import { ScrollArea } from "@/booking/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/booking/components/ui/tabs";
import { useLanguage } from "@/booking/lib/i18n/LanguageContext";
import { useState } from "react";

const Performance = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const { translations } = useLanguage();
  
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        
        <div className="flex-1 overflow-auto">
          <ScrollArea className="h-full">
            <div className="container max-w-7xl mx-auto p-6">
              <div className="flex flex-col gap-2 mb-6">
                <h1 className="text-3xl font-bold">{translations.performanceMetrics}</h1>
                <p className="text-muted-foreground">
                  {translations.analyzeEventPerformance}
                </p>
              </div>
              
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-4 mb-8">
                  <TabsTrigger value="overview">{translations.overview}</TabsTrigger>
                  <TabsTrigger value="revenue">{translations.revenue}</TabsTrigger>
                  <TabsTrigger value="attendance">{translations.attendance}</TabsTrigger>
                  <TabsTrigger value="engagement">{translations.engagement}</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="space-y-6 animate-fade-in">
                  <PerformanceOverview />
                </TabsContent>
                
                <TabsContent value="revenue" className="space-y-6 animate-fade-in">
                  <RevenueMetrics />
                </TabsContent>
                
                <TabsContent value="attendance" className="space-y-6 animate-fade-in">
                  <AttendanceMetrics />
                </TabsContent>
                
                <TabsContent value="engagement" className="space-y-6 animate-fade-in">
                  <EngagementMetrics />
                </TabsContent>
              </Tabs>
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
};

export default Performance;
