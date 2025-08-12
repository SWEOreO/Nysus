import {
  borderRadius,
  Box,
  colors,
  Flex,
  fontSizes,
  fontWeights,
} from "@/styles";
import { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom";
import styled from "styled-components";
import { Container, Label } from "./shared";

interface MultiSelectProps {
  options: string[];
  value: string[];
  onChange: (selected: string[]) => void;
  placeholder?: string;
  label?: string;
  isLightTheme?: boolean;
  error?: string;
  style?: React.CSSProperties;
}

function DropdownPortal({
  children,
  anchorRef,
  dropdownRef,
  isLightTheme,
}: {
  children: React.ReactNode;
  anchorRef: React.RefObject<HTMLDivElement>;
  dropdownRef: React.RefObject<HTMLDivElement>;
  isLightTheme?: boolean;
}) {
  const [coords, setCoords] = useState<{
    top: number;
    left: number;
    width: number;
  }>({
    top: 0,
    left: 0,
    width: 0,
  });

  useEffect(() => {
    const el = anchorRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      setCoords({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
        width: rect.width,
      });
    }
  }, [anchorRef.current]);

  return ReactDOM.createPortal(
    <Dropdown
      ref={dropdownRef}
      $isLightTheme={isLightTheme}
      style={{
        position: "absolute",
        top: coords.top,
        left: coords.left,
        width: coords.width,
      }}
    >
      {children}
    </Dropdown>,
    document.body
  );
}

export default function MultiSelect({
  options,
  value,
  onChange,
  placeholder = "Select...",
  label,
  isLightTheme = false,
  error,

  ...rest
}: MultiSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as Node;
      const container = containerRef.current;
      const dropdown = dropdownRef.current;
      if (
        container &&
        !container.contains(target) &&
        dropdown &&
        !dropdown.contains(target)
      ) {
        setIsOpen(false);
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const toggle = (option: string) => {
    const newValue = value.includes(option)
      ? value.filter((v) => v !== option)
      : [...value, option];
    onChange(newValue);
  };

  const removeTag = (option: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(value.filter((v) => v !== option));
  };

  const handleFocus = () => {
    setIsFocused(true);
    setIsOpen(true);
  };

  let styles = { ...rest?.style };
  if (error) {
    styles = {
      borderColor: colors.red,
      color: colors.red,
    };
  }

  return (
    <Box {...rest}>
      <Container
        ref={containerRef}
        $isfocused={isFocused}
        $isLightTheme={isLightTheme}
        onClick={handleFocus}
        style={styles}
      >
        {label && <Label $isLightTheme={isLightTheme}>{label}</Label>}

        <SelectContent>
          <ContentArea>
            {value.length === 0 ? (
              <Placeholder $isLightTheme={isLightTheme}>
                {placeholder}
              </Placeholder>
            ) : (
              <Tags>{value.join(", ")}</Tags>
            )}
          </ContentArea>

          <Arrow $isOpen={isOpen} $isLightTheme={isLightTheme}>
            ▼
          </Arrow>
        </SelectContent>

        {isOpen && (
          <DropdownPortal
            anchorRef={containerRef}
            dropdownRef={dropdownRef}
            isLightTheme={isLightTheme}
          >
            {options.map((option) => (
              <Option
                key={option}
                $selected={value.includes(option)}
                $isLightTheme={isLightTheme}
                onClick={() => toggle(option)}
              >
                <Checkbox
                  $checked={value.includes(option)}
                  $isLightTheme={isLightTheme}
                >
                  {value.includes(option) && "✓"}
                </Checkbox>
                {option}
              </Option>
            ))}
          </DropdownPortal>
        )}
      </Container>

      {error && <ErrorText style={{ color: colors.red }}>{error}</ErrorText>}
    </Box>
  );
}

const SelectContent = styled(Flex)`
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 24px;
  gap: 8px;
`;

const ContentArea = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  flex-wrap: no-wrap;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  gap: 4px;
  font-size: ${fontSizes.default};
  font-weight: ${fontWeights.default};
`;

const Placeholder = styled.div<{ $isLightTheme?: boolean }>`
  color: ${({ $isLightTheme }) =>
    $isLightTheme ? "rgba(0, 0, 0, 0.4)" : "rgba(255, 255, 255, 0.5)"};
  font-size: ${fontSizes.default};
  font-weight: ${fontWeights.default};
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: no-wrap;
  overflow: scroll;
  white-space: nowrap;
  text-overflow: ellipsis;
  gap: 4px;
  align-items: center;
  color: ${colors.appGreyText};
`;

const Tag = styled.span<{ $isLightTheme?: boolean }>`
  display: flex;
  align-items: center;
  gap: 4px;
  background: ${({ $isLightTheme }) =>
    $isLightTheme ? colors.blue2 : colors.blue};
  color: white;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: ${fontSizes.small};
  font-weight: ${fontWeights.medium};
`;

const Remove = styled.span`
  cursor: pointer;
  font-weight: bold;
  font-size: ${fontSizes.small};
  &:hover {
    opacity: 0.7;
  }
`;

const Arrow = styled.span<{ $isOpen: boolean; $isLightTheme?: boolean }>`
  transition: transform 0.2s;
  transform: ${({ $isOpen }) => ($isOpen ? "rotate(180deg)" : "rotate(0deg)")};
  color: ${({ $isLightTheme }) =>
    $isLightTheme ? colors.black : colors.white};
  font-size: ${fontSizes.small};
  user-select: none;
`;

const Dropdown = styled.div<{ $isLightTheme?: boolean }>`
  background: ${({ $isLightTheme }) =>
    $isLightTheme ? colors.white : "rgba(28, 28, 31, 0.95)"};
  border-radius: ${borderRadius}px;
  backdrop-filter: blur(34px);
  -webkit-backdrop-filter: blur(34px);
  z-index: 1000;
  max-height: 200px;
  overflow-y: auto;
  margin-top: 4px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
`;

const Option = styled.div<{ $selected: boolean; $isLightTheme?: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  cursor: pointer;
  font-size: ${fontSizes.default};
  font-weight: ${fontWeights.default};
  color: ${({ $isLightTheme }) =>
    $isLightTheme ? colors.black : colors.white};
  background: ${({ $selected, $isLightTheme }) =>
    $selected
      ? $isLightTheme
        ? "rgba(59, 130, 246, 0.1)"
        : "rgba(59, 130, 246, 0.2)"
      : "transparent"};

  &:hover {
    background: ${({ $isLightTheme }) =>
      $isLightTheme ? "rgba(0, 0, 0, 0.05)" : "rgba(255, 255, 255, 0.1)"};
  }

  &:first-child {
    border-radius: ${borderRadius}px ${borderRadius}px 0 0;
  }

  &:last-child {
    border-radius: 0 0 ${borderRadius}px ${borderRadius}px;
  }
`;

const Checkbox = styled.div<{ $checked: boolean; $isLightTheme?: boolean }>`
  width: 16px;
  height: 16px;
  border: 2px solid
    ${({ $isLightTheme }) => ($isLightTheme ? colors.black : colors.white)};
  border-radius: 3px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  color: white;
  background: ${({ $checked, $isLightTheme }) =>
    $checked ? ($isLightTheme ? colors.blue2 : colors.blue) : "transparent"};
  border-color: ${({ $checked, $isLightTheme }) =>
    $checked
      ? $isLightTheme
        ? colors.blue2
        : colors.blue
      : $isLightTheme
        ? "rgba(0, 0, 0, 0.3)"
        : "rgba(255, 255, 255, 0.3)"};
`;

const ErrorText = styled.div`
  margin-top: 4px;
  font-size: ${fontSizes.small};
`;
