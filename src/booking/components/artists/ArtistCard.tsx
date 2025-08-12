"use client";

import { Button } from "@/booking/components/ui/button";
import { ConfidenceScore } from "@/booking/components/ui/ConfidenceScore";
import { cn } from "@/lib/utils";
import {
  CalendarIcon,
  ChevronRightIcon,
  GlobeIcon
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export type Artist = {
  id: string;
  name: string;
  image: string;
  genres: string[];
  confidence: number;
  priceRange: {
    min: number;
    max: number;
    currency: string;
  };
  availability: string;
  location: string;
};

interface ArtistCardProps {
  artist: Artist;
  className?: string;
}

export function ArtistCard({ artist, className }: ArtistCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: artist.priceRange.currency,
      maximumFractionDigits: 0,
    }).format(price);
  };
  
  const priceRange = `${formatPrice(artist.priceRange.min)} - ${formatPrice(artist.priceRange.max)}`;
  
  return (
    <div 
      className={cn(
        "group relative rounded-xl overflow-hidden transition-all duration-300",
        "bg-card border border-border/50 hover:border-primary/30",
        "hover-scale",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="aspect-square w-full overflow-hidden bg-muted">
        <img 
          src={artist.image} 
          alt={artist.name}
          className={cn(
            "h-full w-full object-cover transition-transform duration-500",
            isHovered ? "scale-110" : "scale-100"
          )}
        />
      </div>
      
      <div className="absolute top-2 right-2 z-10">
        <ConfidenceScore value={artist.confidence} />
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
        <div className="absolute inset-x-0 bottom-0 p-4 flex flex-col">
          <h3 className="text-lg font-bold text-white">{artist.name}</h3>
          <div className="flex flex-wrap gap-1 mt-1 mb-2">
            {artist.genres.map((genre) => (
              <span 
                key={genre} 
                className="text-xs px-1.5 py-0.5 rounded-full bg-white/20 text-white"
              >
                {genre}
              </span>
            ))}
          </div>
          
          <div className="space-y-1.5 mt-1 mb-3">
            <div className="flex items-center gap-1.5 text-xs text-gray-300">
              <GlobeIcon className="w-3 h-3" />
              <span>{artist.location}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-300">
              <CalendarIcon className="w-3 h-3" />
              <span>{artist.availability}</span>
            </div>
            <div className="font-medium text-sm text-white mt-1">
              {priceRange}
            </div>
          </div>
          
          <Link href={`/dio/artist/${artist.id}`} style={{ zIndex: 5 }}>
            <Button 
              className="w-full gap-1 bg-primary/90 hover:bg-primary text-white"
              size="sm"
            >
              View Profile
              <ChevronRightIcon className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-medium">{artist.name}</h3>
        <div className="flex flex-wrap gap-1 mt-1">
          {artist.genres.slice(0, 2).map((genre) => (
            <span 
              key={genre} 
              className="text-xs px-1.5 py-0.5 rounded-full bg-secondary text-muted-foreground"
            >
              {genre}
            </span>
          ))}
          {artist.genres.length > 2 && (
            <span className="text-xs px-1.5 py-0.5 rounded-full bg-secondary text-muted-foreground">
              +{artist.genres.length - 2}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
