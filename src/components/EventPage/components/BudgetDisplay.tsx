import { borderRadius, Box, colors, fontSizes, P } from "@/styles";
import { usdFormmatter } from "@/utils";
import styled from "styled-components";

export default function BudgetDisplay({
  title,
  budget,
  ref,
  textStyle,
  formatOptions,
  ...rest
}: {
  title: string;
  budget: number;
  textStyle?: React.CSSProperties;
  formatOptions?: Intl.NumberFormatOptions;
} & JSX.IntrinsicElements["div"]) {
  const formatter = formatOptions
    ? new Intl.NumberFormat("en-US", formatOptions)
    : usdFormmatter;
  return (
    <BudgetContainer {...rest}>
      <BudgetTitle>{title}</BudgetTitle>
      <P style={textStyle}>{formatter.format(budget)}</P>
    </BudgetContainer>
  );
}

const BudgetContainer = styled(Box)`
  background: ${colors.darkGrey};
  // border: solid 1px ${colors.darkGrey100};

  border-radius: ${borderRadius}px;

  padding: 12px;
  flex: 1 1 auto;
  max-width: 420px;
`;

const BudgetTitle = styled(P)`
  font-size: ${fontSizes.mediumSmall};
  color: ${colors.darkGrey700};
`;
