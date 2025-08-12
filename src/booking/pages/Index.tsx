import { ArtistTrending } from "@/booking/components/dashboard/ArtistTrending";
import { RegionalMap } from "@/booking/components/dashboard/RegionalMap";
import { TrendChart } from "@/booking/components/dashboard/TrendChart";
import { Navbar } from "@/booking/components/layout/Navbar";
import { Sidebar } from "@/booking/components/layout/Sidebar";
import { Messenger } from "@/booking/components/messenger/Messenger";
import { Badge } from "@/booking/components/ui/badge";
import { Button } from "@/booking/components/ui/button";
import { ScrollArea } from "@/booking/components/ui/scroll-area";
import { useLanguage } from "@/booking/lib/i18n/LanguageContext";
import { H1, P } from "@/styles";
import { Box, Flex } from '@/styles/shared';
import { Calendar, ChevronRight, FileText, Globe, Sparkles, TrendingUp, Users } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import styled from 'styled-components';
import { MetricCard } from "../components/dashboard/MetricCard";
import { Card, CardContent } from "../components/ui/card";

const DashboardContainer = styled(Flex)`
  height: 100vh;
  overflow: hidden;
`;

const MainContent = styled(Flex)`
  flex: 1;
  flex-direction: column;
  overflow: hidden;
`;

const ContentContainer = styled(Box)`
  container-type: inline-size;
  padding: 2rem;
  max-width: 80rem;
  margin: 0 auto;
`;

const Header = styled(Box)`
  margin-bottom: 2.5rem;
  animation: fadeIn 0.3s ease-in;
  text-align: center;

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

const HeaderTitle = styled(H1)`
  font-size: 1.875rem;
  font-weight: 600;
  letter-spacing: -0.025em;
  margin-bottom: 0.5rem;
`;

const HeaderSubtitle = styled(P)`
  font-size: 1.125rem;
  color: var(--muted-foreground, #666);
`;

const QuickAccessSection = styled(Box)`
  margin-bottom: 3rem;
  animation: fadeIn 0.3s ease-in;
`;

const ButtonGrid = styled(Flex)`
  flex-direction: column;
  gap: 1.25rem;
  max-width: 56rem;
  margin: 0 auto;

  @media (min-width: 768px) {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
  }
`;

const PrimaryButtonWrapper = styled(Box)`
  @media (min-width: 768px) {
    grid-column: span 12;
  }
`;

const SecondaryButtonsWrapper = styled(Box)`
  @media (min-width: 768px) {
    grid-column: span 4;
  }
`;

const PrimaryButton = styled(Button)`
  width: 100%;
  padding: 1.75rem 1rem;
  border-radius: 0.75rem;
  font-size: 1.125rem;
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  transition: all 0.2s;

  &:hover {
    box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1);
  }
`;

const SecondaryButton = styled(Button)`
  width: 100%;
  height: 4rem;
  border-radius: 0.75rem;
  background: var(--card-background, rgba(255, 255, 255, 0.05));
  border: 1px solid var(--border-color, rgba(255, 255, 255, 0.1));

  &:hover {
    background: var(--card-hover-background, rgba(255, 255, 255, 0.1));
  }
`;

const MetricsGrid = styled(Flex)`
  flex-direction: column;
  gap: 1.25rem;
  margin-bottom: 2.5rem;

  @media (min-width: 768px) {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const ChartsGrid = styled(Flex)`
  flex-direction: column;
  gap: 1.25rem;
  margin-bottom: 1.5rem;

  @media (min-width: 1024px) {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
  }
`;

const TrendChartCard = styled(Card)`
  overflow: hidden;
  border: 1px solid var(--border-color, rgba(255, 255, 255, 0.1));
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
`;

const Dashboard = () => {
  const [showMessenger, setShowMessenger] = useState(false);
  const { translations } = useLanguage();

  return (
    <DashboardContainer $direction="row">
      <Sidebar />
      
      <MainContent>
        <Navbar />
        
        <ScrollArea className="flex-1">
          <ContentContainer>
            <Header>
              <HeaderTitle>{translations.welcome}</HeaderTitle>
              <HeaderSubtitle>
                {translations.bookingIntelligence}
              </HeaderSubtitle>
            </Header>
            
            <QuickAccessSection>
              <ButtonGrid>
                <PrimaryButtonWrapper>
                  <Link href="/dio/booking-request" className="block">
                    <PrimaryButton size="lg">
                      <Calendar className="h-5 w-5 mr-3" />
                      {translations.createBookingRequest}
                      <ChevronRight className="h-5 w-5 ml-2" />
                    </PrimaryButton>
                  </Link>
                </PrimaryButtonWrapper>
                
                <PrimaryButtonWrapper>
                  <PrimaryButton 
                    variant="secondary"
                    size="lg"
                    onClick={() => setShowMessenger(true)}
                  >
                    <FileText className="h-5 w-5 mr-3" />
                    {translations.generateContract}
                    <ChevronRight className="h-5 w-5 ml-2" />
                  </PrimaryButton>
                </PrimaryButtonWrapper>
                
                <SecondaryButtonsWrapper>
                  <Link href="/dio/artist-discovery" className="block">
                    <SecondaryButton variant="outline">
                      <Sparkles className="h-4 w-4 mr-2 text-primary" />
                      {translations.artistDiscovery}
                    </SecondaryButton>
                  </Link>
                </SecondaryButtonsWrapper>
                
                <SecondaryButtonsWrapper>
                  <Link href="/dio/market-forecast" className="block">
                    <SecondaryButton variant="outline">
                      <Globe className="h-4 w-4 mr-2 text-primary" />
                      {translations.marketForecast}
                    </SecondaryButton>
                  </Link>
                </SecondaryButtonsWrapper>
                
                <SecondaryButtonsWrapper>
                  <Link href="/dio/booking-requests" className="block">
                    <SecondaryButton variant="outline">
                      <Users className="h-4 w-4 mr-2 text-primary" />
                      {translations.bookingRequests}
                      <Badge className="ml-2" variant="success">New</Badge>
                    </SecondaryButton>
                  </Link>
                </SecondaryButtonsWrapper>
              </ButtonGrid>
            </QuickAccessSection>
            
            <MetricsGrid>
              <MetricCard 
                title={translations.activeBookingWindows}
                value="38"
                trend={{ value: 12, isPositive: true }}
                icon={<Calendar className="h-4 w-4" />}
                variant="highlight"
                className="stagger-animate-1"
              />
              
              <MetricCard 
                title={translations.pendingRequests}
                value="17"
                trend={{ value: 5, isPositive: true }}
                icon={<Users className="h-4 w-4" />}
                variant="success"
                className="stagger-animate-2"
              />
              
              <MetricCard 
                title={translations.avgConfidenceScore}
                value="78.4"
                trend={{ value: 3, isPositive: true }}
                icon={<TrendingUp className="h-4 w-4" />}
                variant="warning"
                className="stagger-animate-3"
              />
              
              <MetricCard 
                title={translations.artistsAvailable}
                value="127"
                trend={{ value: 8, isPositive: true }}
                icon={<Sparkles className="h-4 w-4" />}
                variant="default"
                className="stagger-animate-4"
              />
            </MetricsGrid>
            
            <ChartsGrid>
              <RegionalMap />
              <ArtistTrending />
            </ChartsGrid>
            
            <Box className="mb-10">
              <TrendChartCard>
                <CardContent className="p-6">
                  <TrendChart />
                </CardContent>
              </TrendChartCard>
            </Box>
          </ContentContainer>
        </ScrollArea>
      </MainContent>
      
      <Messenger open={showMessenger} onOpenChange={setShowMessenger} />
    </DashboardContainer>
  );
};

export default Dashboard;
