import { DarkInput } from "@/components/Input";
import { buttonFontSize } from "@/constants";
import { AppInfoContainer, colors, Flex, P } from "@/styles";
import { EventLink } from "@/types";
import { FilePdfOutlined } from "@ant-design/icons";
import { memo } from "react";
import { toast } from "react-toastify";
import AppLink from "../../AppLink";
import { docCopy } from "../constants";

// ... existing code ...
interface Props {
  documents: EventLink[] | undefined;
  docText: string;
  setDocText: (text: string) => void;
  handleAddDoc: () => void;
  store: any; // Replace 'any' with the actual type of your store
  id: string; // or the appropriate type for id
}

const DocumentList = ({
  documents,
  docText,
  setDocText,
  handleAddDoc,
  store,
  id,
}: Props) => {
  const handleDeleteDoc = async (docId: string) => {
    try {
      store.deleteEventDocument(id, docId);
      const response = await fetch(`/api/event-plans/documents`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: docId }),
      });
      if (!response.ok) {
        throw new Error("Failed to delete document");
      }
      toast.success("Document deleted successfully");
    } catch (error) {
      console.error("Error deleting document:", error);
      toast.error("Failed to delete document. Please try again.");
    }
  };

  const empty = !documents || documents.length === 0;
  const style = empty ? {} : { margin: 0, top: 0 };

  return (
    <Flex $wrap="wrap" $gap="12px" style={{ flex: 1 }}>
      <AppInfoContainer style={style}>
        <FilePdfOutlined
          style={{
            fontSize: 24,
            color: colors.lightGrey600,
            marginBottom: 12,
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
          {docCopy}
        </P>
        <Flex $gap={"8px"}>
          <DarkInput
            placeholder="enter link here"
            value={docText}
            onChange={(e) => setDocText(e.target.value)}
            name="link"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleAddDoc();
              }
            }}
          />
        </Flex>
      </AppInfoContainer>
      {documents?.map((doc) => (
        <AppLink
          isDocument
          key={doc.id}
          link={doc}
          updateEventLink={(newLink) =>
            store.updateEventDocument(id, doc.id, newLink)
          }
          deleteEventLink={() => {
            handleDeleteDoc(doc.id);
          }}
        />
      ))}
    </Flex>
  );
};

export default memo(DocumentList);
