
import { Card, CardContent, CardHeader, CardTitle } from "@/booking/components/ui/card";
import { ChartContainer } from "@/booking/components/ui/chart";
import { Tabs, TabsList, TabsTrigger } from "@/booking/components/ui/tabs";
import { Globe } from "lucide-react";
import { useEffect, useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Graticule,
  Marker,
} from "react-simple-maps";

type RegionData = {
  id: string;
  name: string;
  artists: number;
  score: number;
  growth: number;
  color: string;
  coordinates: [number, number];
};

const regions: RegionData[] = [
  { 
    id: "na", 
    name: "North America", 
    artists: 128, 
    score: 89, 
    growth: 12, 
    color: "#4ECB71",
    coordinates: [-100, 40]
  },
  { 
    id: "eu", 
    name: "Europe", 
    artists: 97, 
    score: 76, 
    growth: 8, 
    color: "#65B8FF",
    coordinates: [15, 50]
  },
  { 
    id: "as", 
    name: "Asia", 
    artists: 86, 
    score: 92, 
    growth: 24, 
    color: "#F7B955",
    coordinates: [105, 35]
  },
  { 
    id: "sa", 
    name: "South America", 
    artists: 42, 
    score: 65, 
    growth: 15, 
    color: "#7573FF",
    coordinates: [-60, -15]
  },
  { 
    id: "au", 
    name: "Australia", 
    artists: 29, 
    score: 72, 
    growth: 4, 
    color: "#F25757",
    coordinates: [135, -25]
  },
  { 
    id: "af", 
    name: "Africa", 
    artists: 31, 
    score: 68, 
    growth: 18, 
    color: "#9975E2",
    coordinates: [20, 0]
  },
];

const geoUrl = "https://raw.githubusercontent.com/deldersveld/topojson/master/world-countries.json";

export function RegionalMap() {
  const [activeTab, setActiveTab] = useState("demand");
  const [selectedRegion, setSelectedRegion] = useState<RegionData | null>(null);
  const [isGlobeRotating, setIsGlobeRotating] = useState(true);
  const [rotationAngle, setRotationAngle] = useState(0);

  // Globe rotation effect
  useEffect(() => {
    let animationFrame: number;
    
    const rotateGlobe = () => {
      if (isGlobeRotating) {
        setRotationAngle((prev) => (prev + 0.2) % 360);
        animationFrame = requestAnimationFrame(rotateGlobe);
      }
    };
    
    animationFrame = requestAnimationFrame(rotateGlobe);
    
    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [isGlobeRotating]);

  return (
    <Card className="col-span-2 row-span-2 overflow-hidden animate-fade-in">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-primary" />
            Regional Demand
          </CardTitle>
          <Tabs defaultValue="demand" className="w-[300px]" onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-3">
              <TabsTrigger value="demand">Demand</TabsTrigger>
              <TabsTrigger value="artists">Artists</TabsTrigger>
              <TabsTrigger value="growth">Growth</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>
      <CardContent className="pl-2 pb-2">
        <div className="relative h-[340px] w-full">
          <div 
            className="absolute inset-0 rounded-lg overflow-hidden bg-secondary/30 backdrop-blur-sm border border-white/5"
            onMouseEnter={() => setIsGlobeRotating(false)}
            onMouseLeave={() => setIsGlobeRotating(true)}
          >
            <ChartContainer 
              config={{
                globe: { theme: { light: "#65B8FF", dark: "#65B8FF" } },
                marker: { theme: { light: "#F25757", dark: "#F25757" } },
              }}
              className="h-full w-full"
            >
              <ComposableMap
                projectionConfig={{
                  rotate: [-rotationAngle, 0, 0],
                  scale: 147
                }}
                className="w-full h-full"
              >
                {/* Add grid lines to the map */}
                <Graticule stroke="#374151" strokeWidth={0.2} strokeOpacity={0.5} />
                
                <Geographies geography={geoUrl}>
                  {({ geographies }) =>
                    geographies.map((geo) => (
                      <Geography
                        key={geo.rsmKey}
                        geography={geo}
                        fill="#1f2937"
                        stroke="#374151"
                        strokeWidth={0.5}
                        style={{
                          default: { outline: "none" },
                          hover: { outline: "none", fill: "#2d3748" },
                          pressed: { outline: "none", fill: "#2d3748" },
                        }}
                      />
                    ))
                  }
                </Geographies>
                
                {regions.map((region) => (
                  <Marker 
                    key={region.id} 
                    coordinates={region.coordinates}
                    onClick={() => setSelectedRegion(region === selectedRegion ? null : region)}
                  >
                    <circle 
                      r={activeTab === "demand" 
                        ? (region.score / 25) + 5
                        : activeTab === "artists" 
                        ? (region.artists / 30) + 5 
                        : (region.growth / 6) + 5
                      }
                      fill={region.color}
                      fillOpacity={0.7}
                      stroke={region.color}
                      strokeWidth={2}
                      className="cursor-pointer transition-all hover:fill-opacity-100"
                    />
                    <text
                      textAnchor="middle"
                      y={-10}
                      style={{
                        fontFamily: "system-ui",
                        fill: "#FFFFFF",
                        fontSize: "8px",
                        fontWeight: "bold",
                        textShadow: "1px 1px 2px #000000",
                        opacity: selectedRegion?.id === region.id ? 1 : 0.7,
                      }}
                      className="pointer-events-none"
                    >
                      {region.name}
                    </text>
                  </Marker>
                ))}
              </ComposableMap>
            </ChartContainer>
            
            {selectedRegion && (
              <div className="absolute bottom-2 right-2 bg-card/70 backdrop-blur-md p-3 rounded-lg border border-border/50 text-sm">
                <div className="font-medium mb-1 flex items-center gap-2">
                  <span 
                    className="h-3 w-3 rounded-full inline-block" 
                    style={{ backgroundColor: selectedRegion.color }}
                  />
                  {selectedRegion.name}
                </div>
                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div>
                    <div className="text-muted-foreground">Confidence</div>
                    <div className="font-medium">{selectedRegion.score}%</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Artists</div>
                    <div className="font-medium">{selectedRegion.artists}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Growth</div>
                    <div className="font-medium text-dio-success">+{selectedRegion.growth}%</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4 mt-4">
          {regions.slice(0, 3).map((region) => (
            <div 
              key={region.id} 
              className="glassmorphism p-3 rounded-lg cursor-pointer hover-scale"
              onClick={() => setSelectedRegion(region === selectedRegion ? null : region)}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{region.name}</span>
                <span 
                  className="h-3 w-3 rounded-full" 
                  style={{ backgroundColor: region.color }}
                />
              </div>
              <div className="flex items-center justify-between mt-2">
                <div className="text-xl font-semibold">
                  {activeTab === "demand" ? `${region.score}%` : 
                   activeTab === "artists" ? region.artists : 
                   `+${region.growth}%`}
                </div>
                <div className="text-xs text-muted-foreground">
                  {activeTab === "demand" ? "Confidence" : 
                   activeTab === "artists" ? "Talents" : 
                   "YoY Growth"}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
