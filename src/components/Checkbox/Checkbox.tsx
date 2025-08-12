import { colors, transitionCss } from "@/styles";
import React from "react";
import styled from "styled-components";

export type CheckboxProps = JSX.IntrinsicElements["input"] & {
  label?: string;
  checked?: boolean;
  error?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  style?: any;
};

const Checkbox = ({
  label,
  checked,
  error,
  onChange,
  style,
  ref,
  ...rest
}: CheckboxProps) => {
  return (
    <Label style={{ ...style }}>
      <StyledCheckbox
        type="checkbox"
        checked={checked}
        onChange={onChange}
        ref={ref}
        {...rest}
      />
      {label && (
        <span style={{ marginLeft: 12, fontSize: "inherit" }}>{label}</span>
      )}
      {error && <ErrorText>{error}</ErrorText>}
    </Label>
  );
};

const StyledCheckbox = styled.input`
  ${transitionCss}
  cursor: pointer;

  &:checked {
    background-color: ${colors.blue};
  }

  &:disabled {
    cursor: not-allowed;
  }
  ::after {
    position: absolute;
    content: "";
    inset: -12px;
  }
`;

const Label = styled.label`
  display: flex;
  align-items: center;

  color: ${colors.black};
  text-align: left;
`;

const ErrorText = styled.span`
  color: ${colors.red};
  margin-left: 8px;
`;

export default Checkbox;
