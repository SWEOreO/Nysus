import { DarkInput } from "@/components/Input";
import { buttonFontSize } from "@/constants";
import { AppInfoContainer, colors, Flex, P } from "@/styles";
import { EventLink } from "@/types";
import { Link } from "lucide-react";
import { memo, useCallback } from "react";
import { toast } from "react-toastify";
import AppLink from "../../AppLink";
import { linkCopy } from "../constants";
import LoadingAnimation from "@/components/LoadingAnimation";

interface Props {
  links: EventLink[] | undefined;
  linkText: string;
  setLinkText: (text: string) => void;
  handleAddLink: () => void;
  store: any; // Replace 'any' with the actual type of your store
  id: string; // or the appropriate type for id
  isLoading: boolean;
}

const LinkList = ({
  links,
  linkText,
  setLinkText,
  handleAddLink,
  store,
  id,
  isLoading
}: Props) => {
  const handleDeleteLink = useCallback(
    async (linkId: string) => {
      try {
        store.deleteEventLink(id, linkId);
        const response = await fetch(`/api/event-plans/links`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ id: linkId }),
        });

        if (!response.ok) {
          throw new Error("Failed to delete link");
        }
        toast.success("Link deleted successfully");
      } catch (error) {
        console.error("Error deleting link:", error);
        toast.error("Failed to delete link. Please try again.");
      }
    },
    [id, store]
  );

  const handleUpdateEventLink = useCallback(
    (linkId: string, newLink: EventLink) => {
      store.updateEventLink(id, linkId, newLink);
    },
    [id, store]
  );

  if (isLoading) {
    return <LoadingAnimation />;
  }

  const empty = !links || links.length === 0;
  const style = empty ? {} : { margin: 0, top: 0 };

  return (
    <Flex $wrap="wrap" $gap="12px" style={{ flex: 1 }}>
      <AppInfoContainer style={style}>
        <Link
          style={{
            fontSize: 24,
            color: colors.lightGrey600,
            marginBottom: 12,
            margin: "auto",
          }}
        />
        <P
          style={{
            color: colors.lightGrey600,
            fontSize: buttonFontSize,
            marginTop: 12,
            marginBottom: 12,
          }}
        >
          {linkCopy}
        </P>
        <Flex $gap={"8px"}>
          <DarkInput
            placeholder="enter link here"
            value={linkText}
            onChange={(e) => setLinkText(e.target.value)}
            name="link"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleAddLink();
              }
            }}
          />
        </Flex>
      </AppInfoContainer>
      {[...(links || [])].reverse().map((link) => (
        <AppLink
          key={link.id}
          link={link}
          updateEventLink={(newLink) => handleUpdateEventLink(link.id, newLink)}
          deleteEventLink={() => handleDeleteLink(link.id)}
        />
      ))}
    </Flex>
  );
};

export default memo(LinkList);
