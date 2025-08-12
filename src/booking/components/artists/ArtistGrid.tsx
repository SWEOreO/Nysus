
import { Button } from "@/booking/components/ui/button";
import { Checkbox } from "@/booking/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/booking/components/ui/dropdown-menu";
import { Input } from "@/booking/components/ui/input";
import { Label } from "@/booking/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/booking/components/ui/select";
import { Separator } from "@/booking/components/ui/separator";
import { Slider } from "@/booking/components/ui/slider";
import { cn } from "@/lib/utils";
import { FilterIcon } from "lucide-react";
import { useState } from "react";
import { Artist, ArtistCard } from "./ArtistCard";

// Sample artist data
const sampleArtists: Artist[] = [
  {
    id: "1",
    name: "Maya Stellar",
    image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&h=400&auto=format&fit=crop&q=80",
    genres: ["Electronic", "Pop", "Dance"],
    confidence: 94,
    priceRange: { min: 15000, max: 25000, currency: "USD" },
    availability: "Available Q2 2023",
    location: "Global",
  },
  {
    id: "2",
    name: "LXNR",
    image: "https://images.unsplash.com/photo-1516575334481-f85287c2c82d?w=400&h=400&auto=format&fit=crop&q=80",
    genres: ["Hip Hop", "R&B"],
    confidence: 87,
    priceRange: { min: 12000, max: 18000, currency: "USD" },
    availability: "EU Tour Q3 2023",
    location: "North America, Europe",
  },
  {
    id: "3",
    name: "Glasswave",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=400&auto=format&fit=crop&q=80",
    genres: ["Indie Rock", "Ambient"],
    confidence: 82,
    priceRange: { min: 8000, max: 15000, currency: "USD" },
    availability: "Available Q1-Q2 2023",
    location: "North America",
  },
  {
    id: "4",
    name: "Midnight Echo",
    image: "https://images.unsplash.com/photo-1493843007199-f4397137f7d9?w=400&h=400&auto=format&fit=crop&q=80",
    genres: ["Alternative", "Rock"],
    confidence: 78,
    priceRange: { min: 10000, max: 20000, currency: "USD" },
    availability: "Asia Tour Q4 2023",
    location: "Asia, Australia",
  },
  {
    id: "5",
    name: "Elysia",
    image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=400&h=400&auto=format&fit=crop&q=80",
    genres: ["Pop", "R&B"],
    confidence: 91,
    priceRange: { min: 18000, max: 30000, currency: "USD" },
    availability: "Available Q2-Q3 2023",
    location: "Global",
  },
  {
    id: "6",
    name: "The Revivalists",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400&h=400&auto=format&fit=crop&q=80",
    genres: ["Rock", "Funk", "Soul"],
    confidence: 85,
    priceRange: { min: 15000, max: 25000, currency: "USD" },
    availability: "Limited Q2 2023",
    location: "North America",
  },
  {
    id: "7",
    name: "Neon Pulse",
    image: "https://images.unsplash.com/photo-1504509546545-e000b4a62425?w=400&h=400&auto=format&fit=crop&q=80",
    genres: ["Synthwave", "Electronic"],
    confidence: 76,
    priceRange: { min: 7000, max: 12000, currency: "USD" },
    availability: "Available Q1-Q4 2023",
    location: "Europe",
  },
  {
    id: "8",
    name: "Aurora Skies",
    image: "https://images.unsplash.com/photo-1604514628550-37477afdf4e3?w=400&h=400&auto=format&fit=crop&q=80",
    genres: ["Indie Pop", "Folk"],
    confidence: 89,
    priceRange: { min: 12000, max: 20000, currency: "USD" },
    availability: "World Tour 2023",
    location: "Global",
  },
];

type FilterState = {
  genres: string[];
  locations: string[];
  priceRange: [number, number];
  availability: string[];
  minConfidence: number;
};

type ViewMode = "grid" | "list";

export function ArtistGrid() {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [priceRange, setPriceRange] = useState<[number, number]>([5000, 30000]);
  const [artists, setArtists] = useState<Artist[]>(sampleArtists);
  
  const formatPriceLabel = (value: number) => {
    return `$${value / 1000}k`;
  };
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div className="flex items-center gap-2">
          <Button 
            variant={viewMode === "grid" ? "default" : "outline"} 
            size="sm"
            onClick={() => setViewMode("grid")}
            className="h-9 px-3"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="1" y="1" width="6" height="6" rx="1" fill="currentColor" />
              <rect x="9" y="1" width="6" height="6" rx="1" fill="currentColor" />
              <rect x="1" y="9" width="6" height="6" rx="1" fill="currentColor" />
              <rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor" />
            </svg>
            <span className="ml-1.5">Grid</span>
          </Button>
          <Button 
            variant={viewMode === "list" ? "default" : "outline"} 
            size="sm"
            onClick={() => setViewMode("list")}
            className="h-9 px-3"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="1" y="1" width="14" height="3" rx="1" fill="currentColor" />
              <rect x="1" y="6" width="14" height="3" rx="1" fill="currentColor" />
              <rect x="1" y="11" width="14" height="3" rx="1" fill="currentColor" />
            </svg>
            <span className="ml-1.5">List</span>
          </Button>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Input 
              placeholder="Search artists..."
              className="w-[200px] h-9 bg-secondary/50"
            />
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-9 px-3 gap-1.5">
                <FilterIcon className="w-4 h-4" />
                <span>Filters</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-80 p-4">
              <DropdownMenuLabel>Filter Artists</DropdownMenuLabel>
              <DropdownMenuSeparator />
              
              <div className="grid gap-4 py-2">
                <div className="space-y-2">
                  <h4 className="text-sm font-medium">Genres</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {["Pop", "Rock", "Electronic", "Hip Hop", "R&B", "Indie"].map((genre) => (
                      <div key={genre} className="flex items-center space-x-2">
                        <Checkbox id={`genre-${genre}`} />
                        <Label htmlFor={`genre-${genre}`} className="text-sm">{genre}</Label>
                      </div>
                    ))}
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium">Price Range</h4>
                    <div className="text-xs text-muted-foreground">
                      {formatPriceLabel(priceRange[0])} - {formatPriceLabel(priceRange[1])}
                    </div>
                  </div>
                  <Slider
                    value={priceRange}
                    min={5000}
                    max={50000}
                    step={1000}
                    onValueChange={(value: any) => setPriceRange(value as [number, number])}
                    className="py-4"
                  />
                </div>
                
                <Separator />
                
                <div className="space-y-2">
                  <h4 className="text-sm font-medium">Location</h4>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select region" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="global">Global</SelectItem>
                        <SelectItem value="north-america">North America</SelectItem>
                        <SelectItem value="europe">Europe</SelectItem>
                        <SelectItem value="asia">Asia</SelectItem>
                        <SelectItem value="australia">Australia</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
                
                <Separator />
                
                <div className="space-y-2">
                  <h4 className="text-sm font-medium">Availability</h4>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select timeframe" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="q1">Q1 2023</SelectItem>
                        <SelectItem value="q2">Q2 2023</SelectItem>
                        <SelectItem value="q3">Q3 2023</SelectItem>
                        <SelectItem value="q4">Q4 2023</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex justify-end gap-2 pt-2">
                  <Button variant="outline" size="sm">Reset</Button>
                  <Button size="sm">Apply Filters</Button>
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <Select defaultValue="confidence">
            <SelectTrigger className="w-[180px] h-9">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Sort by</SelectLabel>
                <SelectItem value="confidence">Confidence Score</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="name">Name A-Z</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div className={cn(
        viewMode === "grid" 
          ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6" 
          : "flex flex-col gap-4"
      )}>
        {artists.map((artist) => (
          <ArtistCard 
            key={artist.id} 
            artist={artist} 
            className={viewMode === "list" ? "flex h-[120px]" : ""}
          />
        ))}
      </div>
    </div>
  );
}
