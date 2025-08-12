import { RegionalMap } from "@/booking/components/dashboard/RegionalMap";
import { Navbar } from "@/booking/components/layout/Navbar";
import { Sidebar } from "@/booking/components/layout/Sidebar";
import { ArtistSocialMediaChart } from "@/booking/components/market/ArtistSocialMediaChart";
import { ArtistStreamingChart } from "@/booking/components/market/ArtistStreamingChart";
import { AudienceDemographicsChart } from "@/booking/components/market/AudienceDemographicsChart";
import { GenrePerformanceChart } from "@/booking/components/market/GenrePerformanceChart";
import { GrowthForecastChart } from "@/booking/components/market/GrowthForecastChart";
import { MarketInsights } from "@/booking/components/market/MarketInsights";
import { PriceTrendsChart } from "@/booking/components/market/PriceTrendsChart";
import { SeasonalTrendsChart } from "@/booking/components/market/SeasonalTrendsChart";
import { ArtistPerformanceComparisonChart } from "@/booking/components/performance/ArtistPerformanceComparisonChart";
import { ArtistRevenueChart } from "@/booking/components/performance/ArtistRevenueChart";
import { OccupancyRateChart } from "@/booking/components/performance/OccupancyRateChart";
import { Avatar, AvatarFallback, AvatarImage } from "@/booking/components/ui/avatar";
import { Button } from "@/booking/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/booking/components/ui/card";
import { ScrollArea } from "@/booking/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/booking/components/ui/tabs";
import { Bell, Download, FileText, Globe, MapPin, Music, TrendingUp, User } from "lucide-react";
import { useState } from "react";

const MarketForecast = () => {
  const [selectedRegion, setSelectedRegion] = useState("na");
  const [selectedArtists, setSelectedArtists] = useState([true, true, true, false, false]);
  
  const regions = [
    { id: "na", name: "North America" },
    { id: "eu", name: "Europe" },
    { id: "as", name: "Asia" },
    { id: "sa", name: "South America" },
    { id: "au", name: "Australia" },
    { id: "af", name: "Africa" },
  ];
  
  const genres = [
    { id: "electronic", name: "Electronic", growth: "+14%" },
    { id: "hiphop", name: "Hip Hop", growth: "+8%" },
    { id: "pop", name: "Pop", growth: "+6%" },
    { id: "rock", name: "Rock", growth: "+2%" },
    { id: "rb", name: "R&B", growth: "+10%" },
  ];
  
  const artists = [
    { 
      id: 1, 
      name: "Maya Stellar", 
      genre: "Electronic", 
      growth: "+24%", 
      fee: "$15k-25k",
      image: "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=150&h=150&auto=format&fit=crop&q=80"
    },
    { 
      id: 2, 
      name: "Neon Pulse", 
      genre: "Electronic", 
      growth: "+18%", 
      fee: "$12k-18k",
      image: "https://images.unsplash.com/photo-1535268647677-300dbf3d78d1?w=150&h=150&auto=format&fit=crop&q=80"
    },
    { 
      id: 3, 
      name: "Echo Valley", 
      genre: "Indie Rock", 
      growth: "+15%", 
      fee: "$10k-15k",
      image: "https://images.unsplash.com/photo-1485833077593-4278bba3f11f?w=150&h=150&auto=format&fit=crop&q=80"
    },
    { 
      id: 4, 
      name: "Synth Collective", 
      genre: "Electronic", 
      growth: "+12%", 
      fee: "$8k-12k",
      image: "https://images.unsplash.com/photo-1501286353178-1ec881214838?w=150&h=150&auto=format&fit=crop&q=80"
    },
    { 
      id: 5, 
      name: "Midnight Rhythm", 
      genre: "R&B", 
      growth: "+10%", 
      fee: "$7k-10k",
      image: "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=150&h=150&auto=format&fit=crop&q=80"
    }
  ];
  
  const toggleArtistSelection = (index: number) => {
    const newSelection = [...selectedArtists];
    newSelection[index] = !newSelection[index];
    setSelectedArtists(newSelection);
  };
  
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        
        <ScrollArea className="flex-1">
          <div className="container py-6 max-w-7xl">
            <header className="mb-8 animate-fade-in">
              <h1 className="text-4xl font-bold tracking-tight">Market Forecast</h1>
              <p className="text-muted-foreground mt-1">
                Comprehensive analysis of market trends, artist demand, and booking opportunities
              </p>
            </header>
            
            <Tabs defaultValue="byRegion" className="w-full">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
                <TabsList className="sm:w-auto">
                  <TabsTrigger value="byRegion" className="gap-1.5">
                    <Globe className="w-4 h-4" />
                    <span>By Region</span>
                  </TabsTrigger>
                  <TabsTrigger value="byGenre" className="gap-1.5">
                    <Music className="w-4 h-4" />
                    <span>By Genre</span>
                  </TabsTrigger>
                  <TabsTrigger value="byArtist" className="gap-1.5">
                    <User className="w-4 h-4" />
                    <span>By Artist</span>
                  </TabsTrigger>
                </TabsList>
                
                <div className="flex items-center gap-3">
                  <Button variant="outline" size="sm" className="h-9 px-3 gap-1.5">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M2 4H14M4 8H12M6 12H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span>Filters</span>
                  </Button>
                  <select className="h-9 px-3 rounded-md border border-input bg-transparent">
                    <option value="q2_2023">Q2 2023</option>
                    <option value="q3_2023">Q3 2023</option>
                    <option value="q4_2023">Q4 2023</option>
                    <option value="q1_2024">Q1 2024</option>
                  </select>
                </div>
              </div>
              
              <TabsContent value="byRegion" className="animate-fade-in">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-6">
                    <RegionalMap />
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <GrowthForecastChart />
                      <PriceTrendsChart />
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle>Region Selector</CardTitle>
                      </CardHeader>
                      <CardContent className="px-2">
                        <div className="flex flex-col space-y-1">
                          {regions.map((region) => (
                            <button
                              key={region.id}
                              className={`flex items-center justify-between px-4 py-2 rounded-md ${
                                selectedRegion === region.id
                                  ? "bg-primary/10 text-primary"
                                  : "hover:bg-secondary"
                              }`}
                              onClick={() => setSelectedRegion(region.id)}
                            >
                              <div className="flex items-center gap-2">
                                <Globe className="h-4 w-4" />
                                <span>{region.name}</span>
                              </div>
                              {selectedRegion === region.id && (
                                <div className="h-2 w-2 rounded-full bg-primary"></div>
                              )}
                            </button>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle>Top Cities</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-dio-success" />
                              <span>New York</span>
                            </div>
                            <span className="text-dio-success">+24%</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-dio-success" />
                              <span>Los Angeles</span>
                            </div>
                            <span className="text-dio-success">+18%</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-dio-success" />
                              <span>Miami</span>
                            </div>
                            <span className="text-dio-success">+15%</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-dio-warning" />
                              <span>Chicago</span>
                            </div>
                            <span className="text-dio-warning">+8%</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-dio-warning" />
                              <span>Toronto</span>
                            </div>
                            <span className="text-dio-warning">+6%</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <MarketInsights />
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="byGenre" className="animate-fade-in">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-6">
                    <GenrePerformanceChart />
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <AudienceDemographicsChart />
                      <SeasonalTrendsChart />
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle>Genre Breakdown</CardTitle>
                      </CardHeader>
                      <CardContent className="px-2">
                        <div className="flex flex-col space-y-1">
                          {genres.map((genre) => (
                            <div
                              key={genre.id}
                              className="flex items-center justify-between px-4 py-2.5 rounded-md hover:bg-secondary"
                            >
                              <div className="flex items-center gap-2">
                                <Music className="h-4 w-4" />
                                <span>{genre.name}</span>
                              </div>
                              <span className="text-dio-success">{genre.growth}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle>Rising Subgenres</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm">Afrobeats</span>
                              <span className="text-sm font-medium">+32%</span>
                            </div>
                            <div className="h-2 bg-secondary rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-dio-success rounded-full"
                                style={{ width: "80%" }}
                              />
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm">Hyperpop</span>
                              <span className="text-sm font-medium">+28%</span>
                            </div>
                            <div className="h-2 bg-secondary rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-dio-success rounded-full"
                                style={{ width: "70%" }}
                              />
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm">Latin Trap</span>
                              <span className="text-sm font-medium">+25%</span>
                            </div>
                            <div className="h-2 bg-secondary rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-dio-success rounded-full"
                                style={{ width: "65%" }}
                              />
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm">Lo-fi House</span>
                              <span className="text-sm font-medium">+21%</span>
                            </div>
                            <div className="h-2 bg-secondary rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-dio-success rounded-full"
                                style={{ width: "60%" }}
                              />
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm">Alt-Folk</span>
                              <span className="text-sm font-medium">+18%</span>
                            </div>
                            <div className="h-2 bg-secondary rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-dio-warning rounded-full"
                                style={{ width: "50%" }}
                              />
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle>Genre Recommendations</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="p-3 bg-secondary/50 rounded-lg">
                            <h4 className="font-medium text-sm mb-1">Electronic</h4>
                            <p className="text-xs text-muted-foreground">
                              Strong summer festival demand. Focus on booking 90-120 days in advance.
                            </p>
                          </div>
                          <div className="p-3 bg-secondary/50 rounded-lg">
                            <h4 className="font-medium text-sm mb-1">Hip Hop</h4>
                            <p className="text-xs text-muted-foreground">
                              Rates increasing in major markets. Consider package deals for multiple artists.
                            </p>
                          </div>
                          <div className="p-3 bg-secondary/50 rounded-lg">
                            <h4 className="font-medium text-sm mb-1">R&B</h4>
                            <p className="text-xs text-muted-foreground">
                              Emerging opportunity in mid-sized venues. Strong crossover appeal with pop audiences.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="byArtist" className="animate-fade-in">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle>Artist Performance Comparison</CardTitle>
                      </CardHeader>
                      <CardContent className="h-[400px]">
                        <ArtistPerformanceComparisonChart />
                      </CardContent>
                    </Card>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle>Social Media Impact</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[250px]">
                          <ArtistSocialMediaChart />
                        </CardContent>
                      </Card>
                      
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle>Streaming Performance</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[250px]">
                          <ArtistStreamingChart />
                        </CardContent>
                      </Card>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle>Revenue by Artist</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[250px]">
                          <ArtistRevenueChart />
                        </CardContent>
                      </Card>
                      
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle>Venue Occupancy Rates</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[250px]">
                          <OccupancyRateChart />
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle>Selected Artists</CardTitle>
                      </CardHeader>
                      <CardContent className="px-0">
                        <div className="flex flex-col">
                          {artists.map((artist, index) => (
                            <div 
                              key={artist.id}
                              className="flex items-center gap-3 py-3 px-6 hover:bg-muted/20 transition-colors border-b border-border/30 last:border-0"
                            >
                              <input
                                type="checkbox"
                                checked={selectedArtists[index]}
                                onChange={() => toggleArtistSelection(index)}
                                className="rounded border-gray-300 text-primary focus:ring-primary"
                              />
                              <Avatar className="w-10 h-10">
                                <AvatarImage 
                                  src={artist.image} 
                                  alt={artist.name}
                                />
                                <AvatarFallback>{artist.name.substring(0, 2)}</AvatarFallback>
                              </Avatar>
                              <div className="flex-1 min-w-0">
                                <div className="font-medium truncate">{artist.name}</div>
                                <div className="text-xs text-muted-foreground">{artist.genre}</div>
                              </div>
                              <div className="text-xs px-2 py-0.5 rounded-full bg-dio-success/10 text-dio-success">
                                {artist.growth}
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle>Market Predictions</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="p-3 bg-secondary/50 rounded-lg border border-border/30">
                            <h4 className="font-medium text-sm mb-1">Trending Artists</h4>
                            <p className="text-xs text-muted-foreground">
                              Maya Stellar and Neon Pulse are projected to see the highest demand growth in Q3 2023.
                            </p>
                          </div>
                          <div className="p-3 bg-secondary/50 rounded-lg border border-border/30">
                            <h4 className="font-medium text-sm mb-1">Fee Projections</h4>
                            <p className="text-xs text-muted-foreground">
                              Average artist fees expected to increase by 12-15% for electronic artists in major markets.
                            </p>
                          </div>
                          <div className="p-3 bg-secondary/50 rounded-lg border border-border/30">
                            <h4 className="font-medium text-sm mb-1">Engagement Metrics</h4>
                            <p className="text-xs text-muted-foreground">
                              Social media following predicts ticket sales with 85% accuracy for emerging artists.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle>Artist Spotlights</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {artists.slice(0, 3).map((artist, index) => (
                            <div key={index} className="flex items-center gap-3 p-3 bg-secondary/30 rounded-lg border border-border/20">
                              <Avatar className="w-12 h-12 rounded-lg">
                                <AvatarImage 
                                  src={artist.image} 
                                  alt={artist.name}
                                  className="object-cover"
                                />
                                <AvatarFallback className="rounded-lg">{artist.name.substring(0, 2)}</AvatarFallback>
                              </Avatar>
                              <div>
                                <h4 className="font-medium text-sm">{artist.name}</h4>
                                <div className="text-xs text-muted-foreground mt-0.5">{artist.genre} • {artist.fee}</div>
                                <div className="flex items-center gap-1 mt-1">
                                  <TrendingUp className="w-3 h-3 text-dio-success" />
                                  <span className="text-xs text-dio-success">{artist.growth} growth</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle>Report Options</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <Button variant="outline" className="w-full justify-start gap-3">
                            <FileText className="w-4 h-4" />
                            <span>Create Custom Report</span>
                          </Button>
                          <Button variant="outline" className="w-full justify-start gap-3">
                            <Download className="w-4 h-4" />
                            <span>Export Data (CSV)</span>
                          </Button>
                          <Button variant="outline" className="w-full justify-start gap-3">
                            <Bell className="w-4 h-4" />
                            <span>Schedule Alerts</span>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
};

export default MarketForecast;
