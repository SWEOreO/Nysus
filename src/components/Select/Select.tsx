import { borderRadius, colors, Text } from "@/styles";
import { RefObject } from "react";
import styled from "styled-components";

// use this or get rid of it
type Props = JSX.IntrinsicElements["select"] & {
  /** Required attribute to accomplish the floating label design, should be set to 'none' when no value is selected */
  "data-value"?: string;
  error?: string;
};

//TODO: this is deprecated, use InputField with select instead

const Select = ({
  children,
  className,
  error,
  ref,
  ...rest
}: Props & { ref?: RefObject<HTMLSelectElement> }) => {
  let extraContent: JSX.Element | null = null;

  if (error) {
    extraContent = <Text style={{ color: colors.red }}>{error}</Text>;
  }

  return (
    <>
      {extraContent}

      <StyledSelect {...rest} ref={ref}>
        {children}
      </StyledSelect>

      {/* <Box>
        <FaChevronDown size={12} />
      </Box> */}
    </>
  );
};

const StyledSelect = styled.select`
  /* Base styles */
  font: inherit;
  width: auto;
  color: ${colors.appBlackText}; // Fixed missing semicolon
  background-color: rgba(255, 255, 255, 0); // More readable format

  /* Padding & Border */
  padding: 16px;
  border: 1px solid ${colors.lightGrey800}; // More readable hex conversion
  border-radius: ${borderRadius}px;

  /* Dropdown options */
  option {
    color: ${colors.white};
    background-color: ${colors.appBlackText}; // Added for better contrast
  }

  /* Hover state */
  &:hover {
    border-color: ${colors.blue};
  }

  /* Focus state */
  &:focus {
    outline: none;
    border-color: ${colors.blue};
  }
`;

export default Select;
