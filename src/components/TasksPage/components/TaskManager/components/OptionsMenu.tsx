"use client";
import Fade from "@/components/Fade/Fade";
import useClickOutside from "@/hooks/useClickOutside";
import {
  Box,
  Text,
  borderRadius,
  colors,
  fontSizes,
  transitionCss,
  zIndexes,
} from "@/styles";
import { PropsWithChildren } from "@/types";
import { useCallback, useRef } from "react";
import styled from "styled-components";

type Props = {
  id?: string;
  style?: any;
  close?: () => void;
  show?: boolean;
  position?: { top: number; left: number };
};

export default function OptionsMenu({
  id,
  style,
  children,
  close,
  show = false,
  position,
}: Props & PropsWithChildren) {
  const ref = useRef<HTMLDivElement>(null);

  const closeCallBack = useCallback(() => {
    close?.();
  }, [close]);

  useClickOutside(ref, closeCallBack);

  return (
    <Fade show={!!show}>
      <Container
        id={id}
        style={{ ...style, ...position }}
        ref={ref}
        $show={!!show}
      >
        {children}
      </Container>
    </Fade>
  );
}

const Container = styled(Box)<{ $show?: boolean }>`
  border-radius: ${borderRadius}px;
  box-shadow: 2px 2px 4px 0 rgba(0, 0, 0, 0.05);
  border: solid 1px ${colors.blue};
  min-width: 120px;
  display: flex;
  flex-direction: column;
  position: absolute;
  background: ${colors.darkGrey400};
  z-index: ${(props) => (props.$show ? zIndexes.contextMenu : -1)};
  transition: opacity 0.3s ease-in-out, z-index 0.3s step-end;
  overflow: hidden;
  margin-top: 4px;
  ${(props) =>
    props.$show &&
    `
    transition: opacity 0.3s ease-in-out, z-index 0s step-start;
  `}
`;

export const OptionLi = styled.li`
  display: block;
  width: 100%;
  padding: 8px;
  display: flex;
  flex-flow: row wrap;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  border-top: solid 1px #ffffff21;
  &:first-child {
    border-top: none;
  }
  ${transitionCss}

  &:hover {
    background: ${colors.darkGrey100};
  }
`;

export const ListOptionText = styled(Text)`
  font-size: ${fontSizes.mediumSmall};
`;
