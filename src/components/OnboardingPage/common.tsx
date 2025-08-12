import {
  colors,
  devices,
  Flex,
  fontSizes,
  fontWeights,
  H1,
  H2,
  H3,
  P,
} from "@/styles";
import styled from "styled-components";

const primaryColor = "#0070f3";
const approvedGreen = "#4CAF50";

export const Container = styled(Flex)`
  min-height: 100vh;
  background: ${colors.white};
  flex-direction: column;
  justify-content: space-between;
`;

export const TopBar = styled(Flex)`
  display: flex;
  padding: 16px;
  justify-content: space-between;
  align-items: center;
`;

export const Logo = styled.img`
  height: 32px;
`;

export const SkipButton = styled.button`
  background: none;
  border: none;
  color: #666;
  font-size: ${fontSizes.default};
  font-weight: ${fontWeights.medium}
  cursor: pointer;
  padding: 8px 12px;
  &:hover {
    color: #000;
  }
`;

export const Content = styled(Flex)`
  text-align: center;
  padding: 40px 0;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

export const Title = styled(H1)`
  font-size: ${fontSizes.medium};
  font-weight: ${fontWeights.semiBold};
  color: ${colors.black};
  span {
    color: ${primaryColor};
  }
`;

export const Subtitle = styled.p`
  color: #666;
  margin: 12px 0 32px;
  font-size: ${fontSizes.default};
`;

export const RoleSelector = styled(Flex)`
  justify-content: center;
  gap: 40px;
  margin-bottom: 40px;
  flex-wrap: wrap;
`;
export const RoleWrapper = styled(Flex)`
  flex-direction: column;
  align-items: center;
  cursor: pointer;
`;

export const RoleCard = styled(Flex)<{ selected: boolean }>`
  background: ${(props) => (props.selected ? "#EAF4FF" : "#f3f3f3")};
  border: ${(props) => (props.selected ? `2px solid ${primaryColor}` : "none")};
  border-radius: 50%;
  width: 120px;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: 0.2s ease;
  img {
    width: 36px;
    height: 36px;
  }
`;

export const RoleText = styled.div`
  margin-top: 10px;
  font-size: ${fontSizes.default};
  color: ${colors.black};
`;

export const BottomRightButtonWrapper = styled(Flex)`
  position: fixed;
  bottom: 24px;
  right: 24px;
`;

export const NextButton = styled.button`
  font-size: ${fontSizes.default};
  font-weight: ${fontWeights.bold};
  background: none;
  border: none;
  color: #005ac1;
  cursor: pointer;
  &:disabled {
    color: #ccc;
    cursor: not-allowed;
  }
`;

export const ProgressBar = styled(Flex)`
  width: 100%;
  height: 6px;
  background: #eee;
`;

export const Progress = styled(Flex)`
  width: 25%;
  height: 100%;
  background: ${primaryColor};
`;

export const ButtonRow = styled(Flex)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 24px;
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
  color: ${colors.black};
  width: 100%;
  padding: 0 20px;
  box-sizing: border-box;
`;

export const NavButton = styled.button`
  background: none;
  border: none;
  font-size: ${fontSizes.default}
  cursor: pointer;
  color: ${primaryColor};
  &:disabled {
    color: #ccc;
    cursor: not-allowed;
  }
`;

export const FormHeader = styled(H2)`
  font-size: ${fontSizes.default}
  font-weight: ${fontWeights.semiBold};
  margin-bottom: 24px;
  color: ${colors.black};
`;

export const ErrorMessage = styled(Flex)`
  color: ${colors.red};
  margin-bottom: 12px;
  font-size: ${fontSizes.default}
  font-weight: ${fontWeights.medium};
`;

// STEP 3 Styles - UPDATED
export const ConnectAccountsHeader = styled(H1)`
  font-size: ${fontSizes.medium};
  font-weight: ${fontWeights.semiBold};
  color: black;
  margin-bottom: 12px;
`;
export const ConnectAccountsSubtitle = styled(P)`
  color: #666;
  margin-bottom: 32px;
  font-size: ${fontSizes.default};
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
`;

// Payment Options
export const PaymentOptionsGrid = styled(Flex)`
  flex-direction: column;
  gap: 20px;
  margin-top: 20px;
  max-width: 900px;
  margin-left: auto;
  margin-right: auto;
  padding: 0 20px;

  @media ${devices.tablet} {
    flex-direction: column;
    align-items: center;
    overflow-x: hidden;
    & > div {
      width: 90%;
      max-width: 350px;
    }
  }
`;

export const PaymentOptionCard = styled(Flex)<{ selected: boolean }>`
  background: ${(props) => (props.selected ? "#EAF4FF" : "#f3f3f3")};
  border: ${(props) =>
    props.selected ? `2px solid ${primaryColor}` : "1px solid #ddd"};
  border-radius: 8px;
  padding: 20px;
  text-align: left;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  flex-direction: column;
  justify-content: space-between;
  min-height: 150px;
  width: 100%;
  max-width: 350px; 

  &:hover {
    box-shadow: ${(props) =>
      props.selected ? "none" : "0 4px 12px rgba(0,0,0,0.08)"};
    transform: ${(props) => (props.selected ? "none" : "translateY(-2px)")};
  }
`;

export const PaymentOptionTitle = styled(H3)`
  font-size: ${fontSizes.defaultPlus}
  font-weight: ${fontWeights.bold};
  color: black;
  margin-bottom: 10px;
`;

export const PaymentOptionDetails = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

export const PaymentDetailItem = styled.li`
  font-size: ${fontSizes.default};
  color: #555;
  margin-bottom: 5px;
  &:last-child {
    margin-bottom: 0;
  }
`;

export const ProfileImageWrapper = styled(Flex)`
  width: 120px;
  height: 120px;
  margin: 0 auto 24px;
`;

export const ProfileImageCircle = styled(Flex)`
  border-radius: 50%;
  width: 120px;
  height: 120px;
  background-size: cover;
  background-position: center;
  cursor: pointer;
  align-items: center;
  justify-content: center;
  border: 2px dashed ${primaryColor};
  transition: all 0.3s ease;
  background-color: #f8f9fc;
  &:hover {
    transform: scale(1.05);
    border-color: #005ac1;
  }
`;

export const OverlayText = styled(Flex)`
  color: ${primaryColor};
  font-size: ${fontSizes.default}
  font-weight: ${fontWeights.semiBold};
  text-align: center;
  padding: 8px;
  pointer-events: none;
  background: rgba(255, 255, 255, 0.85);
  border-radius: 50%;
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;
  position: absolute;
`;

export const PlusIcon = styled(Flex)`
  position: absolute;
  bottom: 4px;
  right: 4px;
  font-size: ${fontSizes.medium}
  color: ${colors.black};
`;

// STEP 4
export const ApprovedContainer = styled(Flex)`
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  flex-grow: 1;
`;

export const ApprovedTitle = styled(H1)`
  font-size: ${fontSizes.medium}
  font-weight: ${fontWeights.semiBold};
  color: black;
  margin-bottom: 30px;
`;

export const ApprovedCheckmark = styled(Flex)`
  width: 150px;
  height: 150px;
  background-color: #e6ffe6;
  border: 4px solid #4caf50;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 36px;
    height: 36px;
  }
`;

export const StartButton = styled.button`
  background-color: ${primaryColor};
  color: ${colors.white};
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: ${fontSizes.defaultPlus};
  font-weight: ${fontWeights.bold};
  cursor: pointer;
  margin-top: 40px;
  box-shadow: 0 4px 8px rgba(0, 112, 243, 0.2);
  transition:
    background-color 0.3s ease,
    transform 0.2s ease;

  &:hover {
    background-color: ${primaryColor};
    transform: translateY(-2px);
  }

  &:active {
    background-color: ${colors.blue2};
    transform: translateY(0);
  }
`;

export const Form = styled(Flex)`
  max-width: 400px;
  width: 70%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;
