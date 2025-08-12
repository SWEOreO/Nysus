import { Dayjs } from "dayjs";

export type TColumn = "backlog" | "todo" | "active" | "completed";

export type StatusType = {
  text: string;
  icon: number;
  column?: TColumn;
};

export type IssueType = {
  title: string;
  description: string;
  status: any;
  id: string;
  dueDate: Dayjs | null;
  assigneeId?: any;
  display_order: number;
};
