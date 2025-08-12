import TeamSelector from "@/app/app/team/TeamSelector";
import {
  borderRadius,
  Box,
  breakpoints,
  colors,
  Flex,
  zIndexes,
} from "@/styles";
import { NavigationNames } from "@/types";
import {
  ArrowRightOutlined,
  CloseOutlined,
  ContactsOutlined,
  HomeFilled,
  MenuOutlined,
  MessageOutlined,
} from "@ant-design/icons";
import {
  ListTodo,
  Presentation,
  TicketIcon,
  UserCircle,
  UserSearch,
  Wallet2Icon,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { IconType } from "react-icons";
import styled from "styled-components";
import Fade from "../Fade/Fade";
import MenuDropDown from "./components/MenuDropDown";
import SideBarLink from "./components/SideBarLink";

const Container = styled(Flex)<{ $isCollapsed?: boolean }>`
  height: 100vh;
  transition: all 0.3s ease-in-out;
  position: relative;
  flex-direction: column;
  width: ${({ $isCollapsed }) => ($isCollapsed ? "80px" : "240px")};
  min-width: ${({ $isCollapsed }) => ($isCollapsed ? "80px" : "240px")};
  padding: ${({ $isCollapsed }) => ($isCollapsed ? "24px 8px" : "24px 12px")};
  z-index: ${zIndexes.sidebar};
`;

const Wrapper = styled(Flex)`
  overflow: hidden;
  color: ${colors.white};
  background: ${colors.appBlack};
  background: #071321;
  padding: 24px 8px;
  flex: 1;
  height: 100%;
  flex-direction: column;
  flex-grow: 1;
  border-radius: 24px;
`;

const Ellispe = styled(Box)<{ $x?: number; $y?: number; $bg?: string }>`
  position: absolute;
  width: 320px;
  height: 320px;
  border-radius: 320px;
  filter: blur(200px);
  z-index: ${zIndexes.regular};
  background: ${({ $bg }) => $bg ?? colors.blue};
  top: ${({ $y }) => $y ?? 0}px;
  left: ${({ $x }) => $x ?? 0}px;
  opacity: 0.65;
`;

const Links = styled(Flex)`
  padding: 12px 0;
  gap: 4px;
  flex-direction: column;
  flex-grow: 1;
  justify-content: flex-start;
`;

const GoldShinyBackground = styled(Box)`
  background: linear-gradient(
    45deg,
    #f5d78e 0%,
    #f9d976 25%,
    #f7c95c 50%,
    #f9d976 75%,
    #f5d78e 100%
  );
  border-radius: 8px;
  padding: 16px;
  margin-top: auto;
  width: 100%;
`;

const ArrowButton = styled.div<{ $isCollapsed: boolean }>`
  background: transparent;
  border: none;
  margin-top: auto;
  cursor: pointer;
  transition: transform 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  border-radius: 100%;
  background: #ffffff1a;
  align-self: flex-end;
  transform: ${({ $isCollapsed }) =>
    $isCollapsed ? "rotate(0deg)" : "rotate(180deg)"};
`;

// Mobile overlay styles
const MobileOverlay = styled(Box)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  z-index: ${zIndexes.overlay};
  display: flex;
  flex-direction: column;
  padding: 24px;
`;

const MobileMenuWrapper = styled(Box)`
  background: transparent;
  width: 100%;
  max-width: 420px;
  margin: 60px auto 0;
  color: ${colors.white};
  overflow-y: auto;
  max-height: calc(100vh - 120px);
`;

const MobileCloseButton = styled.button`
  position: fixed;
  bottom: 24px;
  right: 24px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: none;
  color: white;
  width: 48px;
  height: 48px;
  border-radius: ${borderRadius}px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: ${zIndexes.overlay};
  transition: background 0.2s ease;
  border: solid 1px #3e3e3e33;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
`;

// Create a new styled component for mobile menu links
const MobileSideBarLink = styled(Box)`
  margin-bottom: 8px;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateX(4px);
  }
`;

const DesktopView = styled(Box)`
  display: flex;
  height: 100%;

  @media (max-width: ${breakpoints.tablet}px) {
    display: none;
  }
`;

const MobileView = styled(Box)`
  display: none;

  @media (max-width: ${breakpoints.tablet}px) {
    display: flex;
    align-items: center;
  }
`;

export const sideBarLinks: Record<string, string> = {
  Events: "/app",
  // Tasks: "/app/tasks",
  Messages: "/app/messages",
  Moodboards: "/app/board",
  // Ticketing: "/app/ticketing",

  Pay: "/app/pay",
  // Sponsors: "/app/sponsorship-match",
  // Sponsors: "/app",
  "Profiles Search": "/app/profiles",

  Profile: "/app/profile",

  "Team Settings": "/app/team",
};

export const newNavigationIcon: Record<string, IconType | React.FC> = {
  Events: HomeFilled,
  Tasks: ListTodo,
  Messages: MessageOutlined,
  Moodboards: Presentation,
  Ticketing: TicketIcon,
  Pay: Wallet2Icon,
  "Profiles Search": UserSearch,
  Profile: UserCircle,
  "Team Settings": ContactsOutlined,
};

export const sidebarKeys = Object.keys(sideBarLinks) as NavigationNames[];

export default function Sidebar({
  shrink = true,
  hideSideBar,
}: {
  shrink?: boolean;
  hideSideBar?: boolean;
}) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState<boolean>(shrink);
  const [isAnimationComplete, setIsAnimationComplete] =
    useState<boolean>(shrink);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("sidebarCollapsed");
      setIsCollapsed(saved !== null ? JSON.parse(saved) : shrink);
      setIsAnimationComplete(saved !== null ? JSON.parse(saved) : shrink);
    }
  }, []);

  const toggleSidebar = () => {
    setIsCollapsed((prev: boolean) => {
      const newState = !prev;
      localStorage.setItem("sidebarCollapsed", JSON.stringify(newState));

      // Delay the update to isAnimationComplete to match the animation duration
      setTimeout(() => {
        setIsAnimationComplete(newState);
      }, 300); // 300ms matches the CSS transition duration

      return newState;
    });
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setIsMobileMenuOpen(false);
    }
  };

  const links = useMemo(() => {
    return sidebarKeys.map((key) => {
      const url = sideBarLinks[key];
      return (
        <SideBarLink
          key={key}
          url={url}
          icon={key}
          isCollapsed={isCollapsed ? isCollapsed : isAnimationComplete}
        />
      );
    });
  }, [pathname, isAnimationComplete, isCollapsed]);

  const selector = <TeamSelector />;

  if (isCollapsed === null) {
    return null;
  }

  // If hideSideBar is true, only render the mobile menu
  if (hideSideBar) {
    return (
      <>
        {/* Mobile Toggle Button */}
        <MobileView style={{ display: "flex", alignItems: "center" }}>
          <MobileCloseButton onClick={toggleMobileMenu}>
            <MenuOutlined style={{ fontSize: 24 }} />
          </MobileCloseButton>
        </MobileView>

        {/* Mobile Menu Overlay */}
        <Fade show={isMobileMenuOpen}>
          <MobileOverlay onClick={handleOverlayClick}>
            <MobileCloseButton onClick={toggleMobileMenu}>
              <CloseOutlined style={{ fontSize: 24 }} />
            </MobileCloseButton>

            <MobileMenuWrapper onClick={(e) => e.stopPropagation()}>
              <MenuDropDown isCollapsed={false} />
              <Box style={{ marginBottom: 24 }} />
              <Links>
                {sidebarKeys.map((key) => (
                  <MobileSideBarLink
                    key={key}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <SideBarLink
                      url={sideBarLinks[key]}
                      icon={key}
                      isCollapsed={false}
                      isMobile={true}
                    />
                  </MobileSideBarLink>
                ))}
              </Links>
              <Flex style={{ marginTop: "auto" }} $dir="row" $justify="center">
                {selector}
              </Flex>
            </MobileMenuWrapper>
          </MobileOverlay>
        </Fade>
      </>
    );
  }

  return (
    <>
      {/* Desktop Sidebar */}
      <DesktopView>
        <Container $direction="column" $isCollapsed={isCollapsed}>
          <Wrapper>
            <MenuDropDown
              isCollapsed={isCollapsed ? isCollapsed : isAnimationComplete}
            />
            <Box style={{ marginBottom: 24 }} />
            <Links>{links}</Links>
            <Ellispe $x={-216} $y={461.19} />
            <Ellispe $bg={colors.red} $x={120} $y={203.19} />
            <Ellispe $bg={colors.green} $x={-120} $y={900} />
            <Flex style={{ marginTop: "auto" }} $dir="row" $justify="center">
              {!isCollapsed && !isAnimationComplete && selector}
            </Flex>
            <Flex style={{ marginTop: 12 }} $dir="row" $justify="center">
              <ArrowButton
                onClick={toggleSidebar}
                $isCollapsed={isCollapsed}
                style={{ marginTop: 12 }}
              >
                <ArrowRightOutlined style={{ fontSize: 12 }} color="white" />
              </ArrowButton>
            </Flex>
          </Wrapper>
        </Container>
      </DesktopView>

      {/* Mobile Toggle Button */}
      <MobileView>
        <MobileCloseButton onClick={toggleMobileMenu}>
          <MenuOutlined style={{ fontSize: 24 }} />
        </MobileCloseButton>
      </MobileView>

      {/* Mobile Menu Overlay */}
      <Fade show={isMobileMenuOpen}>
        <MobileOverlay onClick={handleOverlayClick}>
          <MobileCloseButton onClick={toggleMobileMenu}>
            <CloseOutlined style={{ fontSize: 24 }} />
          </MobileCloseButton>

          <MobileMenuWrapper onClick={(e) => e.stopPropagation()}>
            <MenuDropDown isCollapsed={false} />
            <Box style={{ marginBottom: 24 }} />
            <Links>
              {sidebarKeys.map((key) => (
                <MobileSideBarLink
                  key={key}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <SideBarLink
                    url={sideBarLinks[key]}
                    icon={key}
                    isCollapsed={false}
                    isMobile={true}
                  />
                </MobileSideBarLink>
              ))}
            </Links>
            <Flex style={{ marginTop: "auto" }} $dir="row" $justify="center">
              {selector}
            </Flex>
          </MobileMenuWrapper>
        </MobileOverlay>
      </Fade>
    </>
  );
}
