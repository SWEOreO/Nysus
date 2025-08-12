"use client";
import {
  Box,
  colors,
  devices,
  Flex,
  fontSizes,
  padding,
  zIndexes,
} from "@/styles";
import { BellIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styled from "styled-components";

export default function AppLayout({
  children,
  ...rest
}: {
  children?: React.ReactNode;
} & JSX.IntrinsicElements["div"]) {
  const modalRef = useRef<HTMLDivElement>(null);

  const [open, setOpen] = useState(false);
  // Close modal on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  return (
    <Container style={{ ...(rest?.style ?? {}) }}>
      <Header>
        <LogoContainer>
          <Logo src="/images/Emblem-N.png" alt="Logo" />
        </LogoContainer>
        <NotificationsBell onClick={() => setOpen((v) => !v)}>
          <BellIcon
            style={{
              fontSize: fontSizes.default,
              color: colors.white,
            }}
          />
        </NotificationsBell>
        {open && (
          <NotificationsModal ref={modalRef}>
            <h3>Notifications</h3>
            <p>No new notifications.</p>
            {/* Map your notifications here */}
          </NotificationsModal>
        )}
      </Header>
      {children}
    </Container>
  );
}

const Container = styled(Box)`
  width: 100%;
  height: 100vh;
  overflow-y: auto; // Ensure scrolling context
`;

const Header = styled.header`
  padding: 12px ${padding.mobileX}px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.09);
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  margin-bottom: -120px;
  top: 0;
  width: 100%;
  flex: 1 1 auto;

  z-index: ${zIndexes.header};
`;

const NotificationsBell = styled(Box)`
  display: flex;
  align-items: center;
  gap: 16px;
  color: ${colors.appBlackText};
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  position: relative;
`;

const NotificationsModal = styled(Box)`
  position: absolute;
  top: 48px;
  right: 0;
  max-width: 320px;
  min-width: 200px;
  padding: 16px;
  background: ${colors.white};
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.12);
  border-radius: 12px;
  z-index: ${zIndexes.header + 1};
  padding: 24px 16px;
`;

//TODO: make this into a header component
const LogoContainer = styled(Flex)`
  align-items: center;
  justify-content: center;
`;

const Logo = styled.img`
  height: 30px;
  width: auto;
  object-fit: contain;
  @media ${devices.tablet} {
    height: 40px;
  }
`;
