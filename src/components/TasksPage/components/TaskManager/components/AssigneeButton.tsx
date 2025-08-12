import { useTeam } from "@/context/providers/TeamProvider";
import { Box, SelectionButton } from "@/styles";
import { createClient } from "@/utils/supabase/client";
import { UserCircle } from "lucide-react";
import { ForwardedRef, useCallback, useEffect, useState } from "react";
import OptionsMenu, { ListOptionText, OptionLi } from "./OptionsMenu";

const supabase = createClient();

type AssigneeProps = JSX.IntrinsicElements["div"] & {
  assignee?: { name: string; avatar: string };
  setAssignee: (email: string) => void;
};

const AssigneeButton = (
  { assignee, setAssignee, ...rest }: AssigneeProps,
  ref?: ForwardedRef<HTMLDivElement>,
) => {
  const [assigneeOpen, setAssigneeOpen] = useState(false);
  const { teammates } = useTeam();
  const [availableTeammates, setAvailableTeammates] = useState<
    typeof teammates
  >([]);

  useEffect(() => {
    const fetchAvailableTeammates = async () => {
      if (!teammates?.length) return;

      // Get all emails from teammates
      const emails = teammates.map((t) => t.email);

      // Check which emails exist in profiles
      const { data: profiles } = await supabase
        .from("profiles")
        .select("email")
        .in("email", emails);

      const availableEmails = new Set(
        profiles?.map((p: { email: string }) => p.email) || [],
      );

      // Filter teammates to only those with profiles
      const filtered = teammates.filter((teammate) =>
        availableEmails.has(teammate.email),
      );

      setAvailableTeammates(filtered);
    };

    fetchAvailableTeammates();
  }, [teammates]);

  const closeAssignee = () => {
    setAssigneeOpen(false);
  };

  const handleSelectAssignee = (email: string) => {
    setAssignee(email);
    closeAssignee();
  };

  const handleToggleAssignee = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      setAssigneeOpen((prev) => !prev);
    },
    [setAssigneeOpen],
  );

  return (
    <Box style={{ width: "100%" }} {...rest} ref={ref}>
      <SelectionButton
        onClick={handleToggleAssignee}
        style={{
          display: "flex",
          alignItems: "center",
          width: "100%",
          gap: 8,
        }}
      >
        <UserCircle size={12} style={{ flexShrink: 0 }} />
        <ListOptionText
          style={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {assignee?.name || "Assign"}
        </ListOptionText>
      </SelectionButton>
      {assigneeOpen && (
        <OptionsMenu
          close={() => {
            closeAssignee();
          }}
          show={assigneeOpen}
        >
          {availableTeammates?.map((teammate) => (
            <OptionLi
              onClick={(e) => {
                e.stopPropagation();
                handleSelectAssignee(teammate.email);
              }}
              key={teammate.email}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                width: "100%",
              }}
            >
              <UserCircle size={12} style={{ flexShrink: 0 }} />
              <ListOptionText
                style={{
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {teammate.display_name || teammate.email}
              </ListOptionText>
            </OptionLi>
          ))}
        </OptionsMenu>
      )}
    </Box>
  );
};

export default AssigneeButton;
