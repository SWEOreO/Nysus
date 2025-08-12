import { colors } from "@/styles";
import { useState } from "react";
import { styled } from "styled-components";

interface Props {
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value: string;
  name: string;
  defaultColor?: string;
}

const Radio: React.FC<Props & JSX.IntrinsicElements["label"]> = ({
  checked,
  onChange,
  value,
  name,
  children,
  ref,
  defaultColor = colors.white,
  ...rest
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <RadioContainer {...rest}>
      <HiddenRadio
        checked={checked}
        onChange={onChange}
        value={value}
        name={name}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
      <StyledRadio
        checked={checked}
        isFocused={isFocused}
        defaultColor={defaultColor}
      />
      {children}
    </RadioContainer>
  );
};

const StyledRadio = styled.div<{
  checked: boolean;
  isFocused?: boolean;
  defaultColor?: string;
}>`
  display: inline-block;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid
    ${(props) =>
      props.checked || props.isFocused
        ? colors.blue
        : (props.defaultColor ?? colors.white)};
  position: relative;
  cursor: pointer;
  margin-right: 12px;
  transition: all 0.2s ease;
  outline-offset: 2px;

  &:after {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: ${colors.blue};
    opacity: ${(props) => (props.checked ? 1 : 0)};
    transition: all 0.2s ease;
  }
`;

const HiddenRadio = styled.input.attrs({ type: "radio" })`
  position: absolute;
  opacity: 0;
  cursor: pointer;
`;

const RadioContainer = styled.label`
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  color: ${colors.white};
`;

export default Radio;
