import { colors, Flex, fontSizes, fontWeights } from "@/styles";
import styled from "styled-components";

const Badge = styled(Flex)`
  position: absolute;
  top: -6px;
  right: -6px;
  background: linear-gradient(to right, ${colors.red}, ${colors.electric} 140%);
  color: white;
  border-radius: 50%;
  font-size: ${fontSizes.small};
  font-weight: ${fontWeights.semiBold};
  padding: 4px;
  min-width: 26px;
  min-height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

interface Props {
  count: number;
}

const NotificationBadge: React.FC<Props> = ({ count }) => {
  if (!count || count <= 0) return null;

  const displayCount = count > 9 ? "9+" : count.toString();

  return <Badge>{displayCount}</Badge>;
};

export default NotificationBadge;
