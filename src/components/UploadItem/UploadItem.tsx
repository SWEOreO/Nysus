// src/components/EventPage/components/UploadItemComponent.tsx
import { borderRadius, Box, Button, Flex, Text } from "@/styles";
import { colors } from "@/styles/colors";
import { convertToRGBA, truncate } from "@/utils/utils";
import React from "react";

interface Props {
  item: {
    id: string;
    file: File;
    progress: number;
    status: "pending" | "uploading" | "success" | "error";
    errorMessage?: string;
  };
  handleRetry?: (id: string) => void;
  handleRemoveFromQueue: (id: string) => void;
  isBigUpload?: boolean;
}

const UploadItem: React.FC<Props> = ({
  item,
  handleRetry,
  handleRemoveFromQueue,
  isBigUpload,
}) => {
  return (
    <Flex
      key={item.id}
      style={{
        padding: 8,
        flexDirection: "column",
        borderRadius: 4,
        border: `1px solid ${colors.darkGrey200}`,
        alignItems: "flex-start",
        justifyContent: "flex-start",
      }}
    >
      <Text style={{ color: colors.lightGrey100 }}>
        {truncate(item.file.name, 30)}
      </Text>
      <Flex
        style={{ gap: 8, alignItems: "center", alignSelf: "stretch" }}
        $wrap="wrap"
        $justify="space-between"
      >
        {item.status === "uploading" && (
          <Box
            style={{
              width: 100,
              height: 8,
              backgroundColor: convertToRGBA(colors.blue, 0.2),
              borderRadius: borderRadius,
              overflow: "hidden",
              position: "relative",
            }}
          >
            <Box
              style={{
                width: `${item.progress}%`,
                height: "100%",
                backgroundColor: colors.blue,
                position: "absolute",
                top: 0,
                left: 0,
                transition: "width 0.2s ease-in-out",
              }}
            />
          </Box>
        )}

        {item.status === "pending" && <Text>Pending...</Text>}
        {item.status === "success" && (
          <Text style={{ color: colors.green }}>Uploaded!</Text>
        )}
        {item.status === "pending" && (
          <Button
            onClick={() => handleRemoveFromQueue(item.id)}
            style={{ padding: "4px 8px" }}
            $dark
          >
            Remove
          </Button>
        )}
      </Flex>
      {item.status === "error" && (
        <Box>
          <Text style={{ color: colors.red }}>
            Error:22 {item.errorMessage}
          </Text>
          {!!!isBigUpload && (
            <Button
              onClick={() => handleRetry?.(item.id)}
              style={{ padding: "4px 8px" }}
              $dark
            >
              Retry
            </Button>
          )}
        </Box>
      )}
    </Flex>
  );
};

export const MoodBoardUploadItem = ({
  fileName,
  progress,
  status,
  onRetry,
  onRemove,
}: {
  fileName: string;
  progress: number;
  status: string;
  onRetry: () => void;
  onRemove: () => void;
}) => (
  <Flex
    style={{
      padding: 8,
      flexDirection: "column",
      borderRadius: 4,
      border: `1px solid ${colors.darkGrey200}`,
      alignItems: "flex-start",
      justifyContent: "flex-start",
    }}
  >
    <Flex
      style={{
        justifyContent: "space-between",
        marginBottom: 4,
        width: "100%",
      }}
    >
      <Text style={{ color: colors.lightGrey100 }}>
        {truncate(fileName, 30)}
      </Text>
      <Flex $gap={4}>
        {status === "error" && (
          <Button onClick={onRetry} style={{ padding: "4px 8px" }}>
            Retry
          </Button>
        )}
        <Button
          onClick={onRemove}
          $dark
          style={{
            width: 32, // Set width and height to the same value
            height: 32,
            padding: 0, // Remove padding to ensure it's a perfect circle
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minWidth: 0,
            color: colors.white,
            fontSize: 8,
          }}
        >
          X
        </Button>
      </Flex>
    </Flex>
    <Box
      style={{
        width: "100%",
        height: 4,
        backgroundColor: colors.lightGrey600,
        borderRadius: 2,
      }}
    >
      <Box
        style={{
          width: `${progress}%`,
          height: "100%",
          backgroundColor: status === "error" ? colors.red : colors.blue,
          borderRadius: 2,
          transition: "width 0.3s ease",
        }}
      />
    </Box>
  </Flex>
);

export default UploadItem;
