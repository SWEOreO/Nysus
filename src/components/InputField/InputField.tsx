import { colors, Flex, fontSizes, fontWeights, Text } from "@/styles";
import React, { useRef, useState } from "react";
import styled from "styled-components";
import { Container, Label } from "./shared";

interface InputFieldProps {
  isTextarea?: boolean;
  prefix?: any;
  label?: string | any;
  error?: string;
  isLightTheme?: boolean;
  containerStyle?: React.CSSProperties;
}

const InputField: React.FC<
  JSX.IntrinsicElements["input"] & InputFieldProps
> = ({
  isTextarea,
  label,
  value,
  onChange,
  onBlur,
  onFocus,
  id,
  placeholder,
  ref,
  error,
  prefix,
  isLightTheme = false,
  containerStyle,
  ...rest
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const containerRef = useRef(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFocus = (e: any) => {
    setIsFocused(true);
    onFocus?.(e);
  };
  const handleBlur = (e: any) => {
    setIsFocused(false);

    onBlur?.(e);
  };

  let content: JSX.Element | null = null;

  let styles = { ...(containerStyle ?? {}) };
  if (error) {
    styles = {
      borderColor: colors.red,
      color: colors.red,
    };
    content = (
      <>
        <Text style={{ color: colors.red }}>{error}</Text>
      </>
    );
  }

  return (
    <Container
      tabIndex={-1} // Prevent div from being tabbable
      ref={containerRef}
      $isfocused={isFocused ? isFocused : undefined}
      $isLightTheme={isLightTheme}
      onClick={(e) => {
        handleFocus(e);
        inputRef.current?.focus();
      }}
      style={styles}
    >
      {label && (
        <Label htmlFor={rest.name} $isLightTheme={isLightTheme}>
          {label}
        </Label>
      )}
      <Flex $gap={2} $align="center">
        {prefix}
        <InnerInput
          as={isTextarea ? "textarea" : "input"}
          value={value}
          type={rest.type}
          onChange={onChange}
          name={rest.name}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          ref={inputRef}
          $isLightTheme={isLightTheme}
          style={{ minHeight: undefined }}
          {...rest}
        />
      </Flex>

      {content}
    </Container>
  );
};

//TODO: make this and the multi-select component more generic and linked

const InnerInput = styled.input<{ $isLightTheme?: boolean }>`
  width: 100%;
  outline: none;
  border: none;
  background-color: transparent;
  font-family: inherit;
  letter-spacing: inherit;
  font-size: ${fontSizes.default};
  font-weight: ${fontWeights.default};
  color: ${({ $isLightTheme }) =>
    $isLightTheme ? colors.black : colors.white};
  -moz-appearance: none;
  -webkit-appearance: none;

  &::placeholder {
    color: ${({ $isLightTheme }) =>
      $isLightTheme ? "rgba(0, 0, 0, 0.4)" : "rgba(255, 255, 255, 0.5)"};
  }

  &:-webkit-autofill,
  &:-webkit-autofill:hover,
  &:-webkit-autofill:focus,
  &:-webkit-autofill:active {
    -webkit-background-clip: text;
    -webkit-text-fill-color: ${({ $isLightTheme }) =>
      $isLightTheme ? colors.black : colors.white};
    box-shadow: none;
  }
`;

export default InputField;
