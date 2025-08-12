import { Box, Text, borderRadius, colors, fontSizes } from "@/styles";
import { convertToRGBA } from "@/utils";
import styled, { css } from "styled-components";

interface Props {
  onClick?: () => void;
  text?: string;
  small?: boolean;
}
export default function Category({ onClick, text, small }: Props) {
  const Div = small ? SmallContainer : Container;

  return (
    <Div onClick={() => onClick?.()}>
      <Text
        style={{ fontSize: small ? fontSizes.small : fontSizes.mediumSmall }}
      >
        {text}
      </Text>
    </Div>
  );
}

const style = css`
  padding: 12px 16px;
  background: ${convertToRGBA(colors.blue, 0.33)};
  border: solid 2px ${convertToRGBA(colors.blue, 0.48)};
  border-radius: ${borderRadius}px;
  color: ${colors.white};
  width: auto;
  display: inline-block;
  min-width: 80px;
`;
const Container = styled(Box)`
  ${style}
`;

const SmallContainer = styled(Box)`
  ${style}
  padding: 6px 8px;
`;
