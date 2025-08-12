import { AudienceGrowthChart } from "@/booking/components/artist/AudienceGrowthChart";
import { PriceHistoryChart } from "@/booking/components/artist/PriceHistoryChart";
import { StreamingTrendsChart } from "@/booking/components/artist/StreamingTrendsChart";
import { TalentValueChart } from "@/booking/components/artist/TalentValueChart";
import { Navbar } from "@/booking/components/layout/Navbar";
import { Sidebar } from "@/booking/components/layout/Sidebar";
import { ArtistSocialMediaChart } from "@/booking/components/market/ArtistSocialMediaChart";
import { Button } from "@/booking/components/ui/button";
import { ConfidenceScore } from "@/booking/components/ui/ConfidenceScore";
import { ScrollArea } from "@/booking/components/ui/scroll-area";
import { Separator } from "@/booking/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/booking/components/ui/tabs";
import { useLanguage } from "@/booking/lib/i18n/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowLeftIcon,
  BarChart2Icon,
  CalendarIcon,
  DownloadIcon,
  ExternalLinkIcon,
  GlobeIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  MusicIcon,
  Share2Icon,
  SparklesIcon,
  TrendingUpIcon,
  TwitterIcon,
  UsersIcon,
  YoutubeIcon
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

// Mock artist data - in a real app, this would come from an API
const artistData = {
  id: "1",
  name: "Maya Stellar",
  image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&h=800&auto=format&fit=crop&q=80",
  coverImage: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&auto=format&fit=crop&q=80",
  genres: ["Electronic", "Pop", "Dance"],
  confidence: 94,
  bio: "Maya Stellar is a rising electronic music producer and vocalist known for her blend of atmospheric electronic textures and pop vocal sensibilities. With roots in classical piano training and a background in audio engineering, Maya creates immersive sonic landscapes that have garnered attention from major labels and festivals worldwide.",
  highlights: [
    "Performed at Ultra Music Festival 2022",
    "Featured on Billboard's 'Artists to Watch' list",
    "Over 50M streams across platforms",
    "Collaborated with top-tier electronic artists"
  ],
  priceRange: { min: 15000, max: 25000, currency: "USD" },
  availability: "Available Q2-Q3 2023",
  location: "Global",
  socialLinks: {
    instagram: "https://instagram.com",
    twitter: "https://twitter.com",
    youtube: "https://youtube.com"
  },
  pressKit: "/downloads/press-kit.pdf",
  talentValue: {
    current: 85,
    history: [65, 68, 72, 78, 81, 85]
  },
  regionalPerformance: [
    { region: "North America", value: 92 },
    { region: "Europe", value: 88 },
    { region: "Asia", value: 76 },
    { region: "Latin America", value: 65 },
    { region: "Australia", value: 72 }
  ],
  confidenceBreakdown: {
    press: 90,
    streams: 95,
    social: 92,
    fanEngagement: 86
  },
  assets: {
    images: [
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1493843007199-f4397137f7d9?w=400&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1516575334481-f85287c2c82d?w=400&auto=format&fit=crop&q=80"
    ],
    videos: [
      { thumbnail: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&auto=format&fit=crop&q=80", url: "#" }
    ]
  }
};

interface ArtistProfileProps {
  params: {
    id: string;
  };
}

const ArtistProfile = ({ params }: ArtistProfileProps) => {
  const { id } = params;
  const [activeTab, setActiveTab] = useState("overview");
  const { translations } = useLanguage();
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(price);
  };
  
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        
        <ScrollArea className="flex-1">
          {/* Hero Section */}
          <div className="relative h-[300px] overflow-hidden">
            <div 
              className="absolute inset-0 bg-cover bg-center" 
              style={{ backgroundImage: `url(${artistData.coverImage})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/70 to-background" />
            
            <div className="absolute top-6 left-6">
              <Link href="/dio/artist-discovery">
                <Button variant="outline" size="sm" className="gap-1.5 bg-background/30 backdrop-blur-md hover:bg-background/50">
                  <ArrowLeftIcon className="w-4 h-4" />
                  Back to Discovery
                </Button>
              </Link>
            </div>
            
            <div className="absolute right-6 top-6 flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-1.5 bg-background/30 backdrop-blur-md hover:bg-background/50">
                <Share2Icon className="w-4 h-4" />
                Share
              </Button>
              <Button variant="outline" size="sm" className="gap-1.5 bg-background/30 backdrop-blur-md hover:bg-background/50">
                <DownloadIcon className="w-4 h-4" />
                Download EPK
              </Button>
            </div>
            
            <div className="container max-w-7xl mx-auto px-6 pt-20 relative z-10">
              <div className="flex items-end gap-6">
                <div className="w-[120px] h-[120px] rounded-full overflow-hidden border-4 border-background">
                  <img 
                    src={artistData.image} 
                    alt={artistData.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1 pb-4">
                  <div className="flex items-center gap-4">
                    <h1 className="text-4xl font-bold">{artistData.name}</h1>
                    <div className="flex flex-wrap gap-1.5">
                      {artistData.genres.map((genre) => (
                        <span 
                          key={genre} 
                          className="text-xs px-2 py-1 rounded-full bg-primary/15 text-primary"
                        >
                          {genre}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-1.5">
                      <MapPinIcon className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{artistData.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CalendarIcon className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{artistData.availability}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-center">
                    <span className="text-sm text-muted-foreground mb-1">Confidence Score</span>
                    <ConfidenceScore value={artistData.confidence} size="lg" />
                  </div>
                  
                  <Button size="lg" className="gap-1.5">
                    <SparklesIcon className="w-4 h-4" />
                    Request Booking
                  </Button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="container max-w-7xl mx-auto px-6 py-8">
            <Tabs defaultValue="overview" className="w-full" onValueChange={setActiveTab}>
              <TabsList className="w-full max-w-md grid grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="booking-data">Booking Data</TabsTrigger>
                <TabsTrigger value="confidence">Confidence</TabsTrigger>
                <TabsTrigger value="assets">Assets</TabsTrigger>
              </TabsList>
              
              <div className="mt-8">
                {/* Overview Tab */}
                <TabsContent value="overview" className="animate-fade-in">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                      <div className="space-y-6">
                        <div>
                          <h2 className="text-2xl font-bold mb-3">Biography</h2>
                          <p className="text-muted-foreground leading-relaxed">{artistData.bio}</p>
                        </div>
                        
                        <Separator />
                        
                        <div>
                          <h2 className="text-2xl font-bold mb-3">Highlights</h2>
                          <ul className="space-y-2">
                            {artistData.highlights.map((highlight, index) => (
                              <li key={index} className="flex items-center gap-2">
                                <div className="h-2 w-2 rounded-full bg-primary" />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg">Booking Information</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            <div>
                              <h4 className="text-sm font-medium text-muted-foreground mb-1">Price Range</h4>
                              <div className="text-xl font-semibold">
                                {formatPrice(artistData.priceRange.min)} - {formatPrice(artistData.priceRange.max)}
                              </div>
                            </div>
                            
                            <div>
                              <h4 className="text-sm font-medium text-muted-foreground mb-1">Availability</h4>
                              <div className="flex items-center gap-2">
                                <CalendarIcon className="w-4 h-4 text-primary" />
                                <span>{artistData.availability}</span>
                              </div>
                            </div>
                            
                            <Button className="w-full gap-1.5 mt-2">
                              <SparklesIcon className="w-4 h-4" />
                              Request Booking
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                      
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg">Social Media</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <Button variant="outline" className="w-full justify-start gap-3">
                            <InstagramIcon className="w-4 h-4 text-pink-500" />
                            <span>Instagram</span>
                            <ExternalLinkIcon className="w-3 h-3 ml-auto" />
                          </Button>
                          <Button variant="outline" className="w-full justify-start gap-3">
                            <TwitterIcon className="w-4 h-4 text-blue-400" />
                            <span>Twitter</span>
                            <ExternalLinkIcon className="w-3 h-3 ml-auto" />
                          </Button>
                          <Button variant="outline" className="w-full justify-start gap-3">
                            <YoutubeIcon className="w-4 h-4 text-red-500" />
                            <span>YouTube</span>
                            <ExternalLinkIcon className="w-3 h-3 ml-auto" />
                          </Button>
                          <Button variant="outline" className="w-full justify-start gap-3">
                            <MusicIcon className="w-4 h-4 text-green-500" />
                            <span>Spotify</span>
                            <ExternalLinkIcon className="w-3 h-3 ml-auto" />
                          </Button>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </TabsContent>
                
                {/* Booking Data Tab */}
                <TabsContent value="booking-data" className="animate-fade-in">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                      <TalentValueChart currentValue={artistData.talentValue.current} history={artistData.talentValue.history} />
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                        <Card>
                          <CardHeader className="pb-2">
                            <CardTitle className="flex items-center gap-2">
                              <BarChart2Icon className="w-4 h-4 text-primary" />
                              Price History
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <PriceHistoryChart />
                          </CardContent>
                        </Card>
                        
                        <Card>
                          <CardHeader className="pb-2">
                            <CardTitle className="flex items-center gap-2">
                              <TrendingUpIcon className="w-4 h-4 text-primary" />
                              Audience Growth
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <AudienceGrowthChart />
                          </CardContent>
                        </Card>
                      </div>
                      
                      <Card className="mt-6">
                        <CardHeader className="pb-2">
                          <CardTitle className="flex items-center gap-2">
                            <UsersIcon className="w-4 h-4 text-primary" />
                            Streaming Performance
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <StreamingTrendsChart />
                        </CardContent>
                      </Card>
                    </div>
                    
                    <div>
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle>Regional Performance</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            {artistData.regionalPerformance.map((region) => (
                              <div key={region.region}>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm">{region.region}</span>
                                  <span className="text-sm font-medium">{region.value}%</span>
                                </div>
                                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                  <div 
                                    className="h-full bg-primary rounded-full"
                                    style={{ width: `${region.value}%` }}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                      
                      <Card className="mt-6">
                        <CardHeader className="pb-2">
                          <CardTitle>Social Media Growth</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[250px]">
                          <ArtistSocialMediaChart />
                        </CardContent>
                      </Card>
                      
                      <Card className="mt-6">
                        <CardHeader className="pb-2">
                          <CardTitle>Booking Recommendations</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-3">
                            <li className="flex items-start gap-3 pb-3 border-b border-border/50">
                              <GlobeIcon className="w-5 h-5 text-primary mt-0.5" />
                              <div>
                                <h4 className="font-medium">North America Tour</h4>
                                <p className="text-sm text-muted-foreground">
                                  Highest demand in major US cities - ideal for Q2 2023
                                </p>
                              </div>
                            </li>
                            <li className="flex items-start gap-3 pb-3 border-b border-border/50">
                              <CalendarIcon className="w-5 h-5 text-primary mt-0.5" />
                              <div>
                                <h4 className="font-medium">Festival Season</h4>
                                <p className="text-sm text-muted-foreground">
                                  Strong potential for electronic festival circuit in summer 2023
                                </p>
                              </div>
                            </li>
                            <li className="flex items-start gap-3">
                              <MailIcon className="w-5 h-5 text-primary mt-0.5" />
                              <div>
                                <h4 className="font-medium">Brand Partnerships</h4>
                                <p className="text-sm text-muted-foreground">
                                  High brand affinity with tech and lifestyle brands
                                </p>
                              </div>
                            </li>
                          </ul>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </TabsContent>
                
                {/* Confidence Tab */}
                <TabsContent value="confidence" className="animate-fade-in">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                      <Card>
                        <CardHeader>
                          <CardTitle>Confidence Score Breakdown</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-2 gap-6">
                            <div className="flex items-center justify-center flex-col p-6">
                              <ConfidenceScore value={artistData.confidence} size="lg" />
                              <h3 className="text-lg font-medium mt-3">Overall Score</h3>
                              <p className="text-sm text-muted-foreground mt-1">
                                High confidence based on multiple factors
                              </p>
                            </div>
                            
                            <div className="space-y-4">
                              <div>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm">Press Coverage</span>
                                  <span className="text-sm font-medium">{artistData.confidenceBreakdown.press}%</span>
                                </div>
                                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                  <div 
                                    className="h-full bg-dio-success rounded-full"
                                    style={{ width: `${artistData.confidenceBreakdown.press}%` }}
                                  />
                                </div>
                              </div>
                              
                              <div>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm">Streaming Performance</span>
                                  <span className="text-sm font-medium">{artistData.confidenceBreakdown.streams}%</span>
                                </div>
                                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                  <div 
                                    className="h-full bg-dio-success rounded-full"
                                    style={{ width: `${artistData.confidenceBreakdown.streams}%` }}
                                  />
                                </div>
                              </div>
                              
                              <div>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm">Social Media Engagement</span>
                                  <span className="text-sm font-medium">{artistData.confidenceBreakdown.social}%</span>
                                </div>
                                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                  <div 
                                    className="h-full bg-dio-success rounded-full"
                                    style={{ width: `${artistData.confidenceBreakdown.social}%` }}
                                  />
                                </div>
                              </div>
                              
                              <div>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm">Fan Engagement</span>
                                  <span className="text-sm font-medium">{artistData.confidenceBreakdown.fanEngagement}%</span>
                                </div>
                                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                  <div 
                                    className="h-full bg-dio-success rounded-full"
                                    style={{ width: `${artistData.confidenceBreakdown.fanEngagement}%` }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                      
                      <Card className="mt-6">
                        <CardHeader>
                          <CardTitle>Performance Metrics</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[200px] flex items-center justify-center">
                          <div className="text-center text-muted-foreground">
                            <p>Detailed performance metrics would be visualized here</p>
                            <p className="text-sm mt-2">Including streaming numbers, ticket sales, and engagement rates</p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                    
                    <div>
                      <Card>
                        <CardHeader>
                          <CardTitle>Confidence Factors</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                              <div className="w-6 h-6 rounded-full bg-dio-success text-white flex items-center justify-center text-xs font-medium">
                                +
                              </div>
                              <div>
                                <h4 className="font-medium">Strong Press Coverage</h4>
                                <p className="text-sm text-muted-foreground">
                                  Featured in major music publications and blogs
                                </p>
                              </div>
                            </li>
                            
                            <li className="flex items-start gap-3">
                              <div className="w-6 h-6 rounded-full bg-dio-success text-white flex items-center justify-center text-xs font-medium">
                                +
                              </div>
                              <div>
                                <h4 className="font-medium">High Streaming Numbers</h4>
                                <p className="text-sm text-muted-foreground">
                                  Consistently high performance across streaming platforms
                                </p>
                              </div>
                            </li>
                            
                            <li className="flex items-start gap-3">
                              <div className="w-6 h-6 rounded-full bg-dio-success text-white flex items-center justify-center text-xs font-medium">
                                +
                              </div>
                              <div>
                                <h4 className="font-medium">Social Media Growth</h4>
                                <p className="text-sm text-muted-foreground">
                                  Rapid follower growth and high engagement rates
                                </p>
                              </div>
                            </li>
                            
                            <li className="flex items-start gap-3">
                              <div className="w-6 h-6 rounded-full bg-dio-warning text-white flex items-center justify-center text-xs font-medium">
                                !
                              </div>
                              <div>
                                <h4 className="font-medium">Limited Tour History</h4>
                                <p className="text-sm text-muted-foreground">
                                  Still building track record for larger venues
                                </p>
                              </div>
                            </li>
                          </ul>
                        </CardContent>
                      </Card>
                      
                      <Card className="mt-6">
                        <CardHeader>
                          <CardTitle>Trend Analysis</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="p-4 glassmorphism rounded-lg">
                            <h4 className="font-medium text-primary mb-2">Momentum Score</h4>
                            <div className="text-2xl font-bold">+24%</div>
                            <p className="text-sm text-muted-foreground mt-1">
                              Positive momentum over last 90 days
                            </p>
                          </div>
                          
                          <div className="mt-4">
                            <h4 className="text-sm font-medium mb-2">Recent Highlights</h4>
                            <ul className="space-y-2">
                              <li className="flex items-center gap-2 text-sm">
                                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                                <span>New single reached 5M streams in first week</span>
                              </li>
                              <li className="flex items-center gap-2 text-sm">
                                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                                <span>Featured on 3 major editorial playlists</span>
                              </li>
                              <li className="flex items-center gap-2 text-sm">
                                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                                <span>Social engagement up 32% month-over-month</span>
                              </li>
                            </ul>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </TabsContent>
                
                {/* Assets Tab */}
                <TabsContent value="assets" className="animate-fade-in">
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-2xl font-bold mb-4">Gallery</h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {artistData.assets.images.map((image, index) => (
                          <div 
                            key={index} 
                            className="aspect-square rounded-lg overflow-hidden border border-border hover-scale cursor-pointer"
                          >
                            <img 
                              src={image} 
                              alt={`${artistData.name} - ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h2 className="text-2xl font-bold mb-4">Videos</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {artistData.assets.videos.map((video, index) => (
                          <div 
                            key={index} 
                            className="aspect-video rounded-lg overflow-hidden border border-border hover-scale cursor-pointer relative"
                          >
                            <img 
                              src={video.thumbnail} 
                              alt={`${artistData.name} - Video ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-16 h-16 rounded-full bg-primary/80 flex items-center justify-center backdrop-blur-sm">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                  <path d="M8 5V19L19 12L8 5Z" fill="white" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h2 className="text-2xl font-bold mb-4">Downloads</h2>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Button variant="outline" className="h-auto py-6 flex-col gap-2 hover:bg-secondary/50">
                          <DownloadIcon className="w-8 h-8 mb-1 text-primary" />
                          <span className="font-medium">Press Kit (PDF)</span>
                          <span className="text-xs text-muted-foreground">Complete press materials</span>
                        </Button>
                        
                        <Button variant="outline" className="h-auto py-6 flex-col gap-2 hover:bg-secondary/50">
                          <DownloadIcon className="w-8 h-8 mb-1 text-primary" />
                          <span className="font-medium">Technical Rider</span>
                          <span className="text-xs text-muted-foreground">Stage and equipment requirements</span>
                        </Button>
                        
                        <Button variant="outline" className="h-auto py-6 flex-col gap-2 hover:bg-secondary/50">
                          <DownloadIcon className="w-8 h-8 mb-1 text-primary" />
                          <span className="font-medium">Press Photos (ZIP)</span>
                          <span className="text-xs text-muted-foreground">High-resolution images</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
};

export default ArtistProfile;
