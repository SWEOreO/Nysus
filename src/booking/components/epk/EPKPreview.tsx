import { Button } from "@/booking/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/booking/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/booking/components/ui/carousel";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from "@/booking/components/ui/tabs";
import {
  Calendar,
  Download,
  Globe,
  Headphones,
  Image as ImageIcon,
  Instagram,
  Music,
  Twitter,
  Users,
  X,
  Youtube
} from "lucide-react";
import { useState } from "react";

type EPKData = {
  id: string;
  artistName: string;
  genre: string;
  created: string;
  updated: string;
  thumbnail: string;
  hasVideo: boolean;
  type: string;
  bio?: string;
  images?: string[];
  videos?: {url: string, title: string}[];
  socialMedia?: {
    instagram?: string;
    twitter?: string;
    youtube?: string;
  };
  upcomingShows?: {
    date: string;
    venue: string;
    location: string;
  }[];
  musicLinks?: {
    platform: string;
    url: string;
  }[];
};

type EPKPreviewProps = {
  epk: EPKData | null;
  onClose: () => void;
};

export const EPKPreview = ({ epk, onClose }: EPKPreviewProps) => {
  const [activeTab, setActiveTab] = useState("overview");
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  if (!epk) return null;

  // Ensure we have a valid fallback image in case any image is broken
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.currentTarget;
    const src = target.src;
    
    // Mark this image URL as failed
    setFailedImages(prev => ({ ...prev, [src]: true }));
    
    // Set a fallback image
    target.src = "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=1470&auto=format&fit=crop";
    
    // Log the error for debugging
    console.log(`Image failed to load: ${src}`);
  };

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-lg w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="px-4 py-3 border-b border-border flex items-center justify-between">
          <div className="font-medium">EPK Preview: {epk.artistName}</div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X size={18} />
          </Button>
        </div>
        
        <div className="flex-1 overflow-auto">
          <div className="relative w-full h-64 md:h-80 lg:h-96 overflow-hidden">
            <img 
              src={epk.thumbnail} 
              alt={epk.artistName} 
              className="w-full h-full object-cover"
              onError={handleImageError}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-80"></div>
            <div className="absolute bottom-0 left-0 p-6">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{epk.artistName}</h1>
              <div className="flex items-center gap-3">
                <span className="bg-primary/90 text-white px-3 py-1 rounded-full text-sm">
                  {epk.genre}
                </span>
                <span className="text-white/90 text-sm flex items-center gap-1">
                  <Calendar size={14} /> Updated {new Date(epk.updated).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="mb-6">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="media">Media</TabsTrigger>
                <TabsTrigger value="shows">Shows</TabsTrigger>
                <TabsTrigger value="music">Music</TabsTrigger>
                <TabsTrigger value="contact">Contact</TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Artist Bio</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {epk.bio || `${epk.artistName} is a ${epk.genre} artist known for their unique sound and captivating performances. With a growing fanbase and distinctive musical style, they've been making waves in the industry.`}
                    </p>
                  </CardContent>
                </Card>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Globe size={18} /> Online Presence
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {epk.socialMedia ? (
                        <div className="flex flex-wrap gap-3">
                          {epk.socialMedia.instagram && (
                            <Button variant="outline" size="sm" className="h-9">
                              <Instagram size={16} className="mr-2" /> Instagram
                            </Button>
                          )}
                          {epk.socialMedia.twitter && (
                            <Button variant="outline" size="sm" className="h-9">
                              <Twitter size={16} className="mr-2" /> Twitter
                            </Button>
                          )}
                          {epk.socialMedia.youtube && (
                            <Button variant="outline" size="sm" className="h-9">
                              <Youtube size={16} className="mr-2" /> YouTube
                            </Button>
                          )}
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground">Social media links not available</p>
                      )}
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Users size={18} /> Target Audience
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Primary demographic is 18-35 year old music enthusiasts who appreciate {epk.genre.toLowerCase()} with crossover appeal to indie and mainstream listeners.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
              
              <TabsContent value="media" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ImageIcon size={18} /> Photos
                    </CardTitle>
                    <CardDescription>Professional promotional photos</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {epk.images && epk.images.length > 0 ? (
                      <Carousel className="w-full">
                        <CarouselContent>
                          {epk.images.map((img, idx) => (
                            <CarouselItem key={idx} className="md:basis-1/2 lg:basis-1/3">
                              <div className="p-1">
                                <div className="overflow-hidden rounded-md aspect-video bg-muted">
                                  <img
                                    src={img}
                                    alt={`${epk.artistName} promo ${idx + 1}`}
                                    className="w-full h-full object-cover"
                                    onError={handleImageError}
                                  />
                                </div>
                              </div>
                            </CarouselItem>
                          ))}
                        </CarouselContent>
                        <CarouselPrevious className="left-2" />
                        <CarouselNext className="right-2" />
                      </Carousel>
                    ) : (
                      <div className="text-center py-6 text-muted-foreground">
                        <ImageIcon size={36} className="mx-auto mb-3 opacity-30" />
                        <p>No promotional photos available</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
                
                {epk.hasVideo && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Youtube size={18} /> Videos
                      </CardTitle>
                      <CardDescription>Performance and promotional videos</CardDescription>
                    </CardHeader>
                    <CardContent>
                      {epk.videos && epk.videos.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {epk.videos.map((video, idx) => (
                            <div key={idx} className="rounded-md overflow-hidden bg-muted aspect-video">
                              <div className="w-full h-full flex items-center justify-center">
                                <p className="text-muted-foreground">{video.title}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-6 text-muted-foreground">
                          <Youtube size={36} className="mx-auto mb-3 opacity-30" />
                          <p>Video content would appear here</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
              
              <TabsContent value="shows" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar size={18} /> Upcoming Shows
                    </CardTitle>
                    <CardDescription>Tour dates and performances</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {epk.upcomingShows && epk.upcomingShows.length > 0 ? (
                      <div className="space-y-4">
                        {epk.upcomingShows.map((show, idx) => (
                          <div key={idx} className="flex justify-between items-center border-b border-border/50 pb-3 last:border-0">
                            <div>
                              <div className="font-medium">{show.venue}</div>
                              <div className="text-sm text-muted-foreground">{show.location}</div>
                            </div>
                            <div className="text-right">
                              <div className="font-medium">{new Date(show.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</div>
                              <div className="text-sm text-muted-foreground">{new Date(show.date).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-6 text-muted-foreground">
                        <Calendar size={36} className="mx-auto mb-3 opacity-30" />
                        <p>No upcoming shows at the moment</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="music" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Headphones size={18} /> Listen
                    </CardTitle>
                    <CardDescription>Music streaming platforms</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {epk.musicLinks && epk.musicLinks.length > 0 ? (
                      <div className="flex flex-wrap gap-3">
                        {epk.musicLinks.map((link, idx) => (
                          <Button key={idx} variant="outline">
                            <Music size={16} className="mr-2" /> {link.platform}
                          </Button>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-6 text-muted-foreground">
                        <Music size={36} className="mx-auto mb-3 opacity-30" />
                        <p>No music links available</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="contact" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Booking Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="font-medium">Booking Agent</div>
                        <div className="text-muted-foreground">NYSUS Agency</div>
                      </div>
                      <div>
                        <div className="font-medium">Contact Email</div>
                        <div className="text-muted-foreground">booking@nysusagency.com</div>
                      </div>
                      <div>
                        <div className="font-medium">Phone</div>
                        <div className="text-muted-foreground">(555) 123-4567</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
        
        <div className="px-6 py-4 border-t border-border flex justify-between items-center">
          <div className="text-sm text-muted-foreground">
            EPK Type: <span className="font-medium text-foreground">{epk.type}</span>
          </div>
          <Button>
            <Download size={16} className="mr-2" /> Download Full EPK
          </Button>
        </div>
      </div>
    </div>
  );
};
