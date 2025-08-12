import { useIssueStore } from "@/context/providers/IssuesProvider";
import {
  Box,
  Button,
  FadeOverlay,
  SelectionButton,
  SmallText,
  colors,
} from "@/styles";
import dayjs, { Dayjs } from "dayjs";

import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { DatePicker } from "antd";
import { CalendarIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import Fade from "../../../Fade/Fade";
import { AutoResizeTextarea } from "../../../Input";
import { CloseX, Container, Row, TitleInput } from "./common";
import OptionsMenu from "./components/OptionsMenu";
import StatusButton, { defaultStatusList } from "./components/StatusButton";

interface Props {
  show: boolean;
  close: () => void;
  fullscreen?: boolean;
  // assignTaskTo: ({
  //   taskId,
  //   user,
  // }: {
  //   taskId: string;
  //   user: {
  //     email: string;
  //   };
  // }) => void;
}

export default function TaskManager({ show, close }: Props) {
  const {
    status,
    title,
    description,
    setTitle,
    setDescription,
    setStatus,
    softReset,
    submitNewIssue,
    dueDate,
    setDueDate,
  } = useIssueStore((state) => state);

  const ref = useRef<HTMLDivElement>(null);

  const [assigneeOpen, setAssigneeOpen] = useState(false);
  const [dueDateOpen, setDueDateOpen] = useState(false);

  useEffect(() => {
    if (!status?.text) {
      setStatus(defaultStatusList[0]);
    }
  }, [status, setStatus]);

  const editor = useEditor({
    extensions: [StarterKit],
    content: description?.length === 0 ? "<p>Add info here</p>" : description,
    onUpdate: ({ editor }) => {
      setDescription(editor.getText());
    },
  });

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setTitle(e.target.value);

  // const handleToggleAssignee = () => {
  //   setAssigneeOpen((prev) => !prev);
  // };

  const handleToggleDueDate = () => {
    setDueDateOpen((prev) => !prev);
  };

  const handleDateChange = (dueDate: Dayjs) => {
    setDueDate(dueDate);
    setDueDateOpen(false);
  };

  const handleClose = () => {
    softReset();
    editor?.commands?.clearContent();
    close();
  };

  // const handleSubmit = () => {
  //   submitNewIssue();
  //   editor?.commands?.clearContent();
  //   close();
  // };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) {
      return;
    }
    handleClose();
  };

  const handleSave = () => {
    setTitle(title);
    submitNewIssue();
    handleClose();
  };

  return (
    <Fade show={show}>
      <FadeOverlay
        onClick={handleOverlayClick}
        style={{ background: "rgb(142 142 142 / 7%)" }}
      >
        <Container ref={ref}>
          <Row>
            <SmallText>New Task</SmallText>
            <CloseX onClick={handleClose}>
              <SmallText style={{ color: colors.white }}>X</SmallText>
            </CloseX>
          </Row>
          <Row style={{ justifyContent: "flex-start" }}>
            <StatusButton status={status} setStatus={setStatus} />
            <TitleInput
              placeholder="Issue Title"
              style={{ flex: 1 }}
              value={title}
              onChange={handleTitleChange}
            />
          </Row>
          <Box style={{ marginTop: 12, borderRadius: 10 }}>
            <AutoResizeTextarea
              placeholder="Add Description here"
              dark
              style={{ background: "transparent !important" }}
              onChange={(e) => setDescription(e.target.value)}
              value={description}
            />
          </Box>
          <Row style={{ justifyContent: "flex-start", marginTop: 12 }}>
            <Group>
              <OptionsMenu
                close={() => setAssigneeOpen(false)}
                show={assigneeOpen}
              />
            </Group>
            <Group>
              <SelectionButton onClick={handleToggleDueDate}>
                <CalendarIcon size={12} />{" "}
                {dueDate?.format("MMM DD, YYYY") ?? "due date"}
              </SelectionButton>

              <DatePicker
                minDate={dayjs()}
                className="white-placeholder"
                open={dueDateOpen}
                placeholder="Due Date"
                onClick={handleToggleDueDate}
                style={{
                  fontFamily: "inherit",
                  background: colors.appDarkInputBg,
                  color: colors.white,
                  border: "none",
                  visibility: "hidden",
                  width: 0,
                  position: "absolute",
                  height: 0,
                  top: 12,
                }}
                value={dueDate}
                onChange={handleDateChange}
              />
            </Group>
          </Row>
          <Row
            style={{
              justifyContent: "flex-end",
              marginTop: 16,
              borderWidth: 0,
              borderTopColor: colors.transGray,
              borderStyle: "solid",
              borderTopWidth: 1,
              paddingTop: 12,
            }}
          >
            <Button onClick={handleSave}>Save</Button>
            <Button $dark onClick={handleClose}>
              Cancel
            </Button>
          </Row>
        </Container>
      </FadeOverlay>
    </Fade>
  );
}

const Group = styled(Box)``;
