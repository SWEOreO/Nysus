import { zIndexes } from "@/styles";
import { Ellipsis } from "lucide-react";
import React, { useMemo, useState } from "react";
import styled from "styled-components";

const DropdownContainer = styled.div`
  position: relative;
  display: inline-block;
  display: flex;
`;

const DropdownList = styled.ul<{ isVisible: boolean }>`
  position: absolute;
  top: 100%;
  left: 0;
  background: white;
  box-shadow: 0 4px 6px rgb(1 2 11 / 10%);
  border-radius: 8px;
  list-style: none;
  padding: 0;
  margin: 0;
  min-width: 160px;
  opacity: ${(props) => (props.isVisible ? 1 : 0)};
  // transform: translateY(${(props) => (props.isVisible ? "0" : "-10px")});
  transition: opacity 0.2s ease-in-out, transform 0.2s ease-in-out;
  pointer-events: ${(props) => (props.isVisible ? "auto" : "none")};
  z-index: ${zIndexes.contextMenu};
  overflow: hidden;
`;

const DropdownItem = styled.li`
  padding: 10px 16px;
  cursor: pointer;
  transition: background 0.2s;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  &:last-child {
    border-bottom-color: transparent;
  }

  &:hover {
    background: #f0f0f0;
  }
`;

const Dropdown: React.FC<
  JSX.IntrinsicElements["div"] & {
    items: any[];
    dropdownLabel?: any;
    ellipsisStyle?: any;
  }
> = ({ items, dropdownLabel, ellipsisStyle, ...rest }) => {
  const [isVisible, setIsVisible] = useState(false);

  const renderedItems = useMemo(
    () =>
      items?.map((curr: any, i) => <DropdownItem key={i}>{curr}</DropdownItem>),
    [items]
  );

  return (
    <DropdownContainer
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      {...rest}
    >
      {dropdownLabel ?? (
        <Ellipsis style={{ padding: 0, height: 12, ...ellipsisStyle }} />
      )}
      <DropdownList isVisible={isVisible}>{renderedItems}</DropdownList>
    </DropdownContainer>
  );
};

export default Dropdown;
