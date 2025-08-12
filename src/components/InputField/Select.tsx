import {
    colors,
    fontSizes,
    fontWeights
} from "@/styles";
import { useRef } from "react";
import styled from "styled-components";
import { Container, Label } from "./shared";

interface SelectProps {
  value: string;
  onChange: (a: any) => void;
  placeholder?: string;
  label?: string;
  isLightTheme?: boolean;
  error?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export default function Select({
  value,
  onChange,
  placeholder = "Select...",
  label,
  isLightTheme = false,
  error,
  children,
  ...rest
}: SelectProps) {
  const selectRef = useRef<HTMLSelectElement>(null);

  let styles = { ...rest?.style };
  if (error) {
    styles = {
      borderColor: colors.red,
      color: colors.red,
    };
  }

  const handleContainerClick = () => {
    selectRef.current?.focus();
  };

  const getDisplayValue = () => {
    if (!value) return placeholder;
    
    // Find the selected option's text content
    const selectedOption = selectRef.current?.querySelector(`option[value="${value}"]`) as HTMLOptionElement;
    return selectedOption?.textContent || value;
  };

  return (
    <Container
      $isfocused={false}
      $isLightTheme={isLightTheme}
      style={styles}
      onClick={handleContainerClick}
      {...rest}
    >
      {label && <Label $isLightTheme={isLightTheme}>{label}</Label>}

      <SelectWrapper>
        <DisplayValue $isLightTheme={isLightTheme}>
          {getDisplayValue()}
        </DisplayValue>
        
        <Arrow $isLightTheme={isLightTheme}>▼</Arrow>
        
        <HiddenSelect
          ref={selectRef}
          value={value}
          onChange={onChange}
          $isLightTheme={isLightTheme}
        >
          <option value="">{placeholder}</option>
          {children}
        </HiddenSelect>
      </SelectWrapper>

      {error && <ErrorText style={{ color: colors.red }}>{error}</ErrorText>}
    </Container>
  );
}

const SelectWrapper = styled.div`
  position: relative;
  width: 100%;
  cursor: pointer;
`;

const DisplayValue = styled.div<{ $isLightTheme?: boolean }>`
  padding: 8px 12px;
  color: ${({ $isLightTheme }) =>
    $isLightTheme ? colors.black : colors.white};
  font-size: ${fontSizes.default};
  font-weight: ${fontWeights.default};
  min-height: 24px;
  display: flex;
  align-items: center;
`;

const Arrow = styled.span<{ $isLightTheme?: boolean }>`
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: ${({ $isLightTheme }) =>
    $isLightTheme ? colors.black : colors.white};
  font-size: ${fontSizes.small};
  pointer-events: none;
`;

const HiddenSelect = styled.select<{ $isLightTheme?: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
  z-index: 1;

  &:focus {
    outline: none;
  }
`;

const ErrorText = styled.div`
  margin-top: 4px;
  font-size: ${fontSizes.small};
`;
