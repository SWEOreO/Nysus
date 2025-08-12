'use client';
import { Avatar, AvatarFallback, AvatarImage } from "@/booking/components/ui/avatar";
import { Button } from "@/booking/components/ui/button";
import { ScrollArea } from "@/booking/components/ui/scroll-area";
import { Separator } from "@/booking/components/ui/separator";
import { useLanguage } from "@/booking/lib/i18n/LanguageContext";
import { colors } from "@/styles/colors";
import { Box, Flex } from "@/styles/shared";
import {
  Activity,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileText,
  Globe,
  Home,
  Library,
  Menu,
  MessageSquare,
  Settings,
  Sparkles,
  User,
  Wallet
} from "lucide-react";
import { useState } from "react";
import styled from "styled-components";

type NavItemProps = {
  icon: React.ReactNode;
  label: string;
  to: string;
  isCollapsed: boolean;
  isActive?: boolean;
};

const SidebarContainer = styled(Flex)<{ $isCollapsed: boolean }>`
  flex-direction: column;
  border-right: 1px solid ${colors.darkGrey100};
  height: 100vh;
  position: sticky;
  top: 0;
  z-index: 30;
  transition: all 0.3s ease-in-out;
  width: ${props => props.$isCollapsed ? "70px" : "240px"};
`;

const Header = styled(Flex)`
  height: 60px;
  padding: 0 12px;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid ${colors.darkGrey200};
`;

const Logo = styled(Flex)`
  align-items: center;
  gap: 8px;
`;

const LogoText = styled.span`
  font-weight: bold;
  font-size: 1.125rem;
  color: ${colors.white};
`;

const BetaBadge = styled.span`
  font-size: 0.75rem;
  background: ${colors.darkGrey200}cc;
  color: ${colors.appGreyText};
  padding: 2px 6px;
  border-radius: 4px;
`;

const NavItemContainer = styled.a<{ $isActive?: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  border-radius: 6px;
  transition: all 0.3s ease-in-out;
  color: ${props => props.$isActive ? colors.blue : colors.appGreyText};
  background: ${props => props.$isActive ? colors.darkGrey200 : 'transparent'};
  justify-content: ${props => props.style?.justifyContent || 'flex-start'};

  &:hover {
    background: ${colors.darkGrey200};
    color: ${colors.white};
  }

  svg {
    width: 20px;
    height: 20px;
    color: ${props => props.$isActive ? colors.blue : 'inherit'};
  }

  &:hover svg {
    color: ${colors.white};
  }
`;

const NavText = styled.span<{ $isActive?: boolean }>`
  font-size: 0.875rem;
  font-weight: 500;
  transition: all 0.3s ease-in-out;
  color: ${props => props.$isActive ? colors.white : colors.appGreyText};

  ${NavItemContainer}:hover & {
    color: ${colors.white};
  }
`;

const NavSection = styled(Flex)`
  flex-direction: column;
  gap: 4px;
  padding: 0 8px;
`;

const SectionTitle = styled.div<{ $isCollapsed: boolean }>`
  font-size: 0.75rem;
  font-weight: 500;
  color: ${colors.appGreyText};
  margin-bottom: 8px;
  text-align: ${props => props.$isCollapsed ? 'center' : 'left'};
  padding: 0 16px;
`;

const ProfileSection = styled(Flex)<{ $isCollapsed: boolean }>`
  border-top: 1px solid ${colors.darkGrey200};
  padding: 12px;
  margin-top: auto;
  ${props => props.$isCollapsed ? 'justify-content: center;' : 'gap: 12px; align-items: center;'}
`;

const ProfileInfo = styled(Box)`
  flex: 1;
  overflow: hidden;
`;

const ProfileName = styled.div`
  font-size: 0.875rem;
  font-weight: 500;
  color: ${colors.white};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const ProfilePlan = styled.div`
  font-size: 0.75rem;
  color: ${colors.appGreyText};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const NavItem = ({ icon, label, to, isCollapsed, isActive }: NavItemProps) => {
  return (
    <NavItemContainer 
      href={to}
      $isActive={isActive}
      style={{ justifyContent: isCollapsed ? 'center' : 'flex-start' }}
    >
      {icon}
      {!isCollapsed && (
        <NavText $isActive={isActive}>
          {label}
        </NavText>
      )}
    </NavItemContainer>
  );
};

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { translations } = useLanguage();

  const navigation = [
    { icon: <Home size={18} />, label: translations.dashboard, to: "/dio" },
    { icon: <Sparkles size={18} />, label: translations.artistDiscovery, to: "/dio/artist-discovery" },
    { icon: <MessageSquare size={18} />, label: translations.bookingRequests, to: "/dio/booking-requests" },
    { icon: <Globe size={18} />, label: translations.marketForecast, to: "/dio/market-forecast" },
    { icon: <Library size={18} />, label: translations.epkLibrary, to: "/dio/epk-library" },
    { icon: <FileText size={18} />, label: translations.contracts, to: "/dio/contracts" },
  ];

  const quickAccessNavigation = [
    { icon: <Activity size={18} />, label: translations.performance, to: "/dio/performance" },
    { icon: <Wallet size={18} />, label: translations.wallet, to: "/dio/wallet" },
    { icon: <User size={18} />, label: translations.profile, to: "/dio/profile" },
    { icon: <Settings size={18} />, label: translations.settings, to: "/dio/settings" },
  ];

  return (
    <SidebarContainer $isCollapsed={isCollapsed}>
      <Header>
        {!isCollapsed ? (
          <Logo>
            <Compass className="w-6 h-6 text-primary" />
            <LogoText>DIO</LogoText>
            <BetaBadge>BETA</BetaBadge>
          </Logo>
        ) : (
          <Compass className="w-6 h-6 text-primary mx-auto" />
        )}
        
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="h-8 w-8 text-muted-foreground hover:text-foreground"
        >
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </Button>
      </Header>
      
      <ScrollArea className="flex-1 py-2">
        <NavSection>
          {navigation.map((item) => (
            <NavItem
              key={item.label}
              icon={item.icon}
              label={item.label}
              to={item.to}
              isCollapsed={isCollapsed}
            />
          ))}
        </NavSection>
        
        <Separator className="my-4" style={{ background: `${colors.darkGrey200}80` }} />
        
        <Box>
          <SectionTitle $isCollapsed={isCollapsed}>
            {!isCollapsed ? translations.quickAccess : "•••"}
          </SectionTitle>
          <NavSection>
            {quickAccessNavigation.map((item) => (
              <NavItem
                key={item.label}
                icon={item.icon}
                label={item.label}
                to={item.to}
                isCollapsed={isCollapsed}
              />
            ))}
          </NavSection>
        </Box>
      </ScrollArea>
      
      <ProfileSection $isCollapsed={isCollapsed}>
        <Avatar className="h-8 w-8">
          <AvatarImage src="" />
          <AvatarFallback className="text-xs bg-primary/20 text-primary">EN</AvatarFallback>
        </Avatar>
        
        {!isCollapsed && (
          <ProfileInfo>
            <ProfileName>NYSUS Team</ProfileName>
            <ProfilePlan>Enterprise Plan</ProfilePlan>
          </ProfileInfo>
        )}
        
        {!isCollapsed && (
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Menu size={16} />
          </Button>
        )}
      </ProfileSection>
    </SidebarContainer>
  );
}
