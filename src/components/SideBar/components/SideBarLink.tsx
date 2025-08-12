import { borderRadius, Box, colors, fontWeights, P } from "@/styles";
import { NavigationNames } from "@/types";
import { HomeFilled } from "@ant-design/icons";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import styled from "styled-components";
import { newNavigationIcon } from "../Sidebar";

const SideBarLink = ({
  url = "",
  icon,
  isCollapsed,
  isMobile = false,
}: {
  url: string;
  icon: NavigationNames;
  isCollapsed?: boolean;
  isMobile?: boolean;
}) => {
  const pathname = usePathname();
  const IconComponent = newNavigationIcon[icon] ?? HomeFilled;

  const isActive = useMemo(() => {
    const cleanPath = pathname?.replace(/\/$/, "");
    const cleanUrl = url.replace(/\/$/, "");
    return cleanPath === cleanUrl;
  }, [pathname, url]);

  const style = useMemo(
    () =>
      isActive
        ? {
            background: "rgb(255 255 255 / 24%)",
            boxShadow: "0px 4px 12px 0px rgb(255 255 255 / 1%)",
          }
        : { background: "transparent" },
    [isActive],
  );

  return (
    <Container
      style={{
        ...style,
        ...(isMobile
          ? {
              background: "transparent",
              padding: "8px 0",
            }
          : {}),
      }}
    >
      <StyledLink
        href={url}
        style={
          isCollapsed
            ? {
                justifyContent: "center",
                flexDirection: "column",
                fontSize: 18,
              }
            : isMobile
              ? {
                  fontSize: 18,
                  fontWeight: fontWeights.medium,
                  gap: 12,
                }
              : {}
        }
      >
        <IconComponent color={colors.white} size={isMobile ? 24 : 20} />
        {!isCollapsed && <>{icon}</>}
      </StyledLink>
    </Container>
  );
};

const Container = styled(Box)<{ active?: boolean }>`
  width: 100%;
  z-index: 1;
  border-radius: ${borderRadius}px;
  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
`;

const StyledLink = styled(P).attrs({ as: "a" })`
  padding: 8px 12px;
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  font-weight: ${fontWeights.default};
`;

export default SideBarLink;
