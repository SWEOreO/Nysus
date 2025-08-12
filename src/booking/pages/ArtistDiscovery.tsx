
import { ArtistGrid } from "@/booking/components/artists/ArtistGrid";
import { Navbar } from "@/booking/components/layout/Navbar";
import { Sidebar } from "@/booking/components/layout/Sidebar";
import { ScrollArea } from "@/booking/components/ui/scroll-area";
import { useLanguage } from "@/booking/lib/i18n/LanguageContext";

const ArtistDiscovery = () => {
  const { translations } = useLanguage();
  
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        
        <ScrollArea className="flex-1">
          <div className="container py-6 max-w-7xl">
            <header className="mb-8 animate-fade-in">
              <h1 className="text-4xl font-bold tracking-tight">{translations.artistDiscoveryTitle}</h1>
              <p className="text-muted-foreground mt-1">
                {translations.artistDiscoveryDesc}
              </p>
            </header>
            
            <ArtistGrid />
          </div>
        </ScrollArea>
      </div>
    </div>
  );
};

export default ArtistDiscovery;
