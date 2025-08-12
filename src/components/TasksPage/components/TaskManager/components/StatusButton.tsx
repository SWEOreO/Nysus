import { Box, SelectionButton } from "@/styles";
import { colors } from "@/styles/colors";
import { StatusType } from "@/types";
import { ForwardedRef, useCallback, useState } from "react";
import { FaCheck, FaCircleHalfStroke, FaRegCircle, FaX } from "react-icons/fa6";
import OptionsMenu, { ListOptionText, OptionLi } from "./OptionsMenu";

const size = 12;

export const StatusIcons: Record<number, JSX.Element> = {
  1: <FaRegCircle size={size} fill={colors.white} />,
  2: <FaCircleHalfStroke size={size} fill={colors.yellow} />,
  3: <FaCheck size={size} fill={colors.green} />,
  4: <FaX size={size} fill={colors.white} />,
};

export const defaultStatusList: StatusType[] = [
  { text: "To Do", icon: 1 },
  {
    text: "In Progress",
    icon: 2,
  },
  { text: "Done", icon: 3 },
  { text: "Not Doing", icon: 4 },
];

type StatusProps = JSX.IntrinsicElements["div"] & {
  status: StatusType;
  statusList?: StatusType[];
  setStatus: (status: StatusType) => void;
};

const StatusButton = (
  { status, statusList = defaultStatusList, setStatus, ...rest }: StatusProps,
  ref?: ForwardedRef<HTMLDivElement>,
) => {
  const [statusOpen, setStatusOpen] = useState(false);

  const closeStatus = () => {
    setStatusOpen(() => false);
  };

  const handleSelectStatus = (status: StatusType) => {
    setStatus(status);
    closeStatus();
  };

  const handleToggleStatus = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      // this is here for a lot of reasons; mainly so that it doesn't affect any outside onclicks
      e.stopPropagation();
      setStatusOpen((prev) => !prev);
    },
    [setStatusOpen],
  );

  return (
    <Box style={{ minWidth: 100 }} {...rest} ref={ref}>
      <SelectionButton onClick={handleToggleStatus}>
        {StatusIcons[status.icon]}
        <ListOptionText>{status.text}</ListOptionText>
      </SelectionButton>
      {statusOpen && (
        <OptionsMenu
          close={() => {
            closeStatus();
          }}
          show={statusOpen}
        >
          {statusList.map(({ text, icon }, i) => {
            return (
              <OptionLi
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectStatus({ text, icon });
                }}
                key={i}
              >
                {StatusIcons[icon]}
                <ListOptionText>{text}</ListOptionText>
              </OptionLi>
            );
          })}
        </OptionsMenu>
      )}
    </Box>
  );
};

export default StatusButton;
