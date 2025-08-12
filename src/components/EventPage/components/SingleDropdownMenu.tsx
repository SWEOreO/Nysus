import { colors, transitionCss } from "@/styles";
import {
  Box,
  MenuItem,
  MenuItemButton,
  MenuItemLink,
  MenuList,
} from "@/styles/shared";
import { useEffect, useRef, useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import styled from "styled-components";

interface SingleLevelDropdownMenuProps {
  buttonLabel: string;
  items: {
    title: string;
    url?: string;
    icon?: JSX.Element;
    action?: () => void;
  }[];
}

const DropdownContainer = styled(Box)`
  position: relative;
`;

const DropdownButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  font-size: 14px;
  padding: 0px 16px;
  background: transparent;
  cursor: pointer;

  &:hover {
    background: rgba(0, 0, 0, 0.05);
    color: ${colors.blue};
  }

  span {
    margin-left: 8px;
  }
`;

const MenuContainer = styled(Box)`
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  top: 32px;
  ${transitionCss}
  animation: fadeIn .25s ease-in;
`;

export const SingleLevelDropdownMenu = ({
  buttonLabel,
  items,
  ref: divRef,
  ...rest
}: SingleLevelDropdownMenuProps & JSX.IntrinsicElements["div"]) => {
  const [open, setOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleToggle = () => {
    setOpen((prev) => {
      if (!prev) setFocusedIndex(null);
      return !prev;
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setFocusedIndex(0);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleToggle();
    } else if (event.key === "Escape") {
      setOpen(false);
      setFocusedIndex(null);
    }
  };

  const handleItemKeyDown = (
    event: React.KeyboardEvent<HTMLLIElement>,
    index: number
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setFocusedIndex((prevIndex) =>
        prevIndex! < items.length - 1 ? prevIndex! + 1 : 0
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setFocusedIndex((prevIndex) =>
        prevIndex! > 0 ? prevIndex! - 1 : items.length - 1
      );
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      const selectedItem = items[index];
      if (selectedItem.url) {
        window.location.href = selectedItem.url;
      } else if (selectedItem.action) {
        selectedItem.action();
      }
      setOpen(false);
      setFocusedIndex(null);
      buttonRef.current?.focus();
    } else if (event.key === "Escape") {
      setOpen(false);
      setFocusedIndex(null);
      buttonRef.current?.focus();
    }
  };

  useEffect(() => {
    const handler = (event: MouseEvent | TouchEvent) => {
      if (
        open &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler);

    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, [open]);

  useEffect(() => {
    if (open && focusedIndex !== null) {
      const focusedItem = document.getElementById(
        `dropdown-item-${focusedIndex}`
      );
      focusedItem?.focus();
    }
  }, [focusedIndex, open]);

  return (
    <DropdownContainer ref={menuRef} {...rest}>
      <DropdownButton
        ref={buttonRef}
        id="dropdown-button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="dropdown-menu"
        type="button"
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
      >
        {buttonLabel}
        <span>{open ? <FaChevronUp /> : <FaChevronDown />}</span>
      </DropdownButton>
      {open && (
        <MenuContainer>
          <MenuList
            role="menu"
            id="dropdown-menu"
            aria-labelledby="dropdown-button"
          >
            {items.map((item, index) => (
              <MenuItem
                role="menuitem"
                key={index}
                id={`dropdown-item-${index}`}
                isFocused={focusedIndex === index}
                tabIndex={focusedIndex === index ? 0 : -1}
                onKeyDown={(event) => handleItemKeyDown(event, index)}
              >
                {item.icon && <span>{item.icon}</span>}
                {item.url ? (
                  <MenuItemLink href={item.url} onClick={() => setOpen(false)}>
                    {item.title}
                  </MenuItemLink>
                ) : (
                  <MenuItemButton
                    onClick={() => {
                      item.action?.();
                      setOpen(false);
                    }}
                    type="button"
                  >
                    {item.title}
                  </MenuItemButton>
                )}
              </MenuItem>
            ))}
          </MenuList>
        </MenuContainer>
      )}
    </DropdownContainer>
  );
};
