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
import Fade from "../../../Fade/Fade";
import { AutoResizeTextarea } from "../../../Input";
import { CloseX, Container, Row, TitleInput } from "./common";
import OptionsMenu from "./components/OptionsMenu";
import StatusButton, { defaultStatusList } from "./components/StatusButton";

const TaskManagerPage = ({
  taskId,
  show,
  close,
}: {
  taskId: string;
  show: boolean;
  close: () => void;
}) => {
  const {
    setTitle,
    title,
    setDescription,
    setStatus,
    softReset,
    updateIssueTitle,
    updateIssueDueDate,
    updateIssueStatus,
    updateIssueDescription,
    issueList,
  } = useIssueStore((state) => state);

  const task = issueList.find((issue) => issue.id === taskId);

  const { status, description, dueDate } = task || {};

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

  useEffect(() => {
    if (task?.title) {
      setTitle(task.title);
    }
  }, [task?.title, setTitle]);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  const handleToggleAssignee = () => {
    setAssigneeOpen((prev) => !prev);
  };

  const handleToggleDueDate = () => {
    setDueDateOpen((prev) => !prev);
  };

  const handleDateChange = (dueDate: Dayjs) => {
    updateIssueDueDate(dueDate, taskId);
    setDueDateOpen(false);
  };

  const handleStatus = (status: any) => {
    updateIssueStatus(status, taskId);
  };
  const handleClose = () => {
    softReset();
    editor?.commands?.clearContent();
    if (title !== task?.title) {
      updateIssueTitle(title, taskId);
    }
    close();
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) {
      return;
    }
    handleClose();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    // Add event listener for keydown
    window.addEventListener("keydown", handleKeyDown);

    // Cleanup event listener on component unmount
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const dateObj = dueDate ? dayjs(dueDate) : null;
  return (
    <Fade show={show}>
      <FadeOverlay
        onClick={handleOverlayClick}
        style={{
          padding: 0,
          paddingLeft: "10%",
          paddingRight: 0,
          background: colors.fadedWhite,
        }}
      >
        <Container
          ref={ref}
          style={{
            width: "100%",
            maxWidth: 1000,
            height: "100%",
            flex: 1,
            marginRight: 0,
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <Row>
            <CloseX
              onClick={handleClose}
              style={{
                marginLeft: "auto",
                background: "#ffffff26",
              }}
            >
              <SmallText style={{ color: colors.white }}>X</SmallText>
            </CloseX>
          </Row>
          <Row style={{ justifyContent: "flex-start" }}>
            <StatusButton status={status} setStatus={handleStatus} />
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
              onChange={(e) => updateIssueDescription(e.target.value, taskId)}
              value={description}
            />
          </Box>
          <Row style={{ justifyContent: "flex-start", marginTop: 12 }}>
            <Box>
              <OptionsMenu
                close={() => setAssigneeOpen(false)}
                show={assigneeOpen}
              />
            </Box>
            <Box>
              <SelectionButton onClick={handleToggleDueDate}>
                <CalendarIcon size={12} />{" "}
                {dateObj ? dateObj.format("MMM DD, YYYY") : "due date"}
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
                value={dateObj}
                onChange={handleDateChange}
              />
            </Box>
          </Row>
          <Box style={{ marginTop: "auto" }}>
            <Button
              onClick={() => {
                handleClose();
              }}
            >
              Done
            </Button>
          </Box>
        </Container>
      </FadeOverlay>
    </Fade>
  );
};

export default TaskManagerPage;
