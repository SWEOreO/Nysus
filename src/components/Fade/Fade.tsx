"use client";
import { Text, fontSizes, zIndexes } from "@/styles";
import React, { useEffect, useState } from "react";
import styled, { keyframes } from "styled-components";

interface FadeProps {
  show: boolean;
  children: React.ReactNode;
  duration?: number;
  className?: string;
  zIndex?: number;
}

const Fade = ({
  show,
  children,
  duration = 0.3,
  className,
  zIndex = zIndexes.overlay,
}: FadeProps) => {
  const [shouldRender, setShouldRender] = useState(show);

  useEffect(() => {
    if (show) {
      setShouldRender(true);
    } else {
      const timer = setTimeout(() => {
        setShouldRender(false);
      }, duration * 1000);
      return () => clearTimeout(timer);
    }
  }, [show, duration]);

  if (!shouldRender && !show) return null;

  return (
    <div
      className={className}
      style={{
        opacity: show ? 1 : 0,
        visibility: show ? "visible" : "hidden",
        transition: `opacity ${duration}s ease, visibility ${duration}s ease`,
        zIndex: zIndex,
        position: "relative",
      }}
    >
      {children}
    </div>
  );
};

const fadeIn = keyframes`
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
`;

const fadeOut = keyframes`
  0% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
`;

const Container = styled.div<{ show: boolean }>`
  z-index: ${zIndexes.overlay};
  animation: ${({ show }) => (show ? fadeIn : fadeOut)} 0.14s ease-in-out
    forwards;
`;

export function ExitX({ onClick }: { onClick: () => void }) {
  return (
    <Text
      as="button"
      onClick={onClick}
      style={{
        fontSize: fontSizes.large,
        padding: 12,
        cursor: "pointer",
        background: "none",
        border: "none",
      }}
      aria-label="Close"
    >
      X
    </Text>
  );
}

export const StyledFade = styled(Fade)`
  z-index: ${zIndexes.overlay};
`;

export default Fade;
