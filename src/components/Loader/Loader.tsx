import { colors } from "@/styles/colors";
import { LoaderCircle } from "lucide-react";
import styled, { css, keyframes } from "styled-components";

const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const animation = css`
  ${rotate} 1.2s forwards infinite linear
`;

const Container = styled.span`
  padding: 2px;
  display: inline-block;
  align-self: center;

  ${css`
    animation: ${animation};
  `};
`;

export default function Loader({
  color,
  size,
  ...rest
}: React.InputHTMLAttributes<HTMLSpanElement> & {
  size?: number;
  color?: string;
}) {
  return (
    <Container {...rest}>
      <LoaderCircle size={size ?? 12} color={color ?? colors.blue} />
    </Container>
  );
}
