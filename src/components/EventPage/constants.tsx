import { borderRadius, Flex, transitionCss } from "@/styles";
import styled from "styled-components";

export const EventIntro = styled(Flex)`
  width: 100%;
  margin-bottom: 12px;
  gap: 12px;
  flex-direction: column;
  padding: 24px;
  border-radius: ${borderRadius}px;
  background: #00000087;

  ${transitionCss}
`;

export type TabOption =
  | "Overview"
  | "Documents"
  | "Links"
  | "Notes"
  | "Media files"
  | "Budget";

export const tabs: TabOption[] = [
  "Overview",
  "Notes",
  "Links",
  "Budget",
  "Media files",
  "Documents",
];

export const defaultTab: TabOption = "Overview";

export const linkCopy =
  "Add a link to content you do not want to forget or miss";
export const docCopy =
  "Upload a document file e.g contract, etc. or paste link to a document";
