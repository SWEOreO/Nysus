import { colors, fontSizes, linkCSS, Text } from "@/styles";
import { PropsWithChildren } from "react";
import styled from "styled-components";

const transBlue = "rgba(67, 142, 254, 0.09)";
interface Props extends PropsWithChildren<{}> {
  active?: boolean;
  onClick: () => void;
}

const NysusButton: React.FC<Props> = ({
  active = false,
  onClick,
  children,
}: Props) => {
  const buttonStyles = active ? { background: colors.blue } : {};
  const textStyles = active ? { color: colors.white } : {};
  return (
    <Button style={buttonStyles} onClick={onClick}>
      <Text style={{ ...textStyles, fontSize: fontSizes.small }}>
        {children}
      </Text>
    </Button>
  );
};

const Button = styled.button`
  min-width: 48px;
  padding: 6px 24px;
  text-align: center;
  background: ${transBlue};
  color: ${colors.blue};
  outline: none;
  display: block;
  border: none;
  border-radius: 24px;
  ${linkCSS}
`;

export default NysusButton;
