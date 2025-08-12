import NysusDropdown from "@/components/NysusDropdown";
import {
  borderRadius,
  Box,
  Flex,
  fontWeights,
  MenuItem,
  MenuItemButton,
  P,
  transitionCss,
  zIndexes,
} from "@/styles";
import { colors } from "@/styles/colors";
import { isImage } from "@/utils/utils";
import { FileIcon, PlayIcon } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FaDownload, FaShare, FaX } from "react-icons/fa6";
import { toast } from "react-toastify";
import styled from "styled-components";

interface MediaFileItemProps {
  file: {
    name: string;
    url: string;
    type?: string;
    thumbnailUrl?: string | null;
  };
  onDelete: (fileName: string) => void;
  onRename: (a: any) => void;
  teamId: string;
  eventId: string;
}

const MediaFileBox = styled.a`
  background: ${colors.darkGrey100};
  padding: 12px 12px 4px;
  border-radius: 8px;
  border: 4px solid transparent;
  width: 198px;
  height: 210px;
  text-decoration: none;
  color: inherit;
  display: flex;
  gap: 8px;
  flex-direction: column;
  ${transitionCss}
  cursor: pointer;
  z-index: unset;

  &:hover {
    border-color: ${colors.blue};
    top: -1px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.042); // Added box-shadow for hover effect
  }
`;

const StyledImage = styled.img`
  width: 100%;
  max-height: 135px;
  flex: 1;
  object-fit: cover;
  border-radius: 4px;
`;

const VideoThumbnailContainer = styled(Box)`
  position: relative;
  width: 100%;
  height: 135px;
`;

const isVideo = (fileName: string) => {
  const videoExtensions = [".mp4", ".mov", ".avi", ".webm"];
  return videoExtensions.some((ext) => fileName.toLowerCase().endsWith(ext));
};

const MediaFileItem: React.FC<MediaFileItemProps> = ({
  file,
  onDelete,
  onRename,
  teamId,
  eventId,
}) => {
  const fileIsImage = useMemo(() => isImage(file.name), [file.name]);
  const fileIsVideo = useMemo(() => isVideo(file.name), [file.name]);

  const [contextMenuPosition, setContextMenuPosition] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setContextMenuPosition(null); // Close context menu
      }
    };

    if (contextMenuPosition) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [contextMenuPosition]);

  const actions = useMemo(
    () => [
      <MenuItem key={1} as="div">
        <MenuItemButton
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            navigator.clipboard
              .writeText(file.url)
              .then(() => {
                //TODO: this may cause issues, figure out if we need to expand on this
                toast("Link Copied"); // Notify the user
                setContextMenuPosition(null);
              })
              .catch((err) => {
                console.error("Failed to copy: ", err);
              });
            setContextMenuPosition(null);
          }}
          style={{
            padding: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            fontWeight: fontWeights.semiBold,
            color: colors.electric, // Adjusted color for share button
          }}
          type="button"
        >
          <FaShare /> {/* Assuming you have an icon for sharing */}
          Share
        </MenuItemButton>
      </MenuItem>,
      <MenuItem key={2} as="div">
        <MenuItemButton
          onClick={async (e) => {
            e.preventDefault();
            e.stopPropagation();
            const response = await fetch(
              `/api/media?teamId=${teamId}&eventId=${eventId}&fileName=${file.name}`,
              {
                method: "POST",
              }
            );
            const blob = await response.blob();
            const blobUrl = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = blobUrl;
            link.download = file.name;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(blobUrl);
            setContextMenuPosition(null);
          }}
          style={{
            padding: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: colors.appBlackText,
            gap: 6,
            fontWeight: fontWeights.medium,
          }}
        >
          <FaDownload />
          Download
        </MenuItemButton>
      </MenuItem>,
      <MenuItem key={3} as="div">
        <MenuItemButton
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onDelete(file.name);
            setContextMenuPosition(null);
          }}
          style={{
            padding: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            fontWeight: fontWeights.semiBold,
            color: colors.red,
          }}
          type="button"
        >
          <FaX />
          Delete
        </MenuItemButton>
      </MenuItem>,
    ],
    [file]
  );
  return (
    <MediaFileBox
      href={file.url}
      target="_blank"
      rel="noopener noreferrer"
      onContextMenu={(e) => {
        e.preventDefault();
        setContextMenuPosition({ x: e.clientX, y: e.clientY });
      }}
    >
      <Box style={{ marginLeft: "auto" }}>
        <NysusDropdown items={actions} />
      </Box>
      {fileIsImage ? (
        <StyledImage src={file.url} alt={file.name} />
      ) : fileIsVideo ? (
        <VideoThumbnailContainer>
          <StyledImage
            src={file.thumbnailUrl || "/video-placeholder.png"}
            alt={file.name}
          />
          <Box
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              background: "rgba(0,0,0,0.5)",
              borderRadius: "50%",
              padding: "10px",
              cursor: "pointer",
            }}
          >
            <PlayIcon size={24} color="white" />
          </Box>
        </VideoThumbnailContainer>
      ) : (
        <Flex
          style={{
            height: 150,
            backgroundColor: colors.appBlack,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 4,
          }}
        >
          <FileIcon size={48} color={colors.blue} />
        </Flex>
      )}
      <P
        style={{
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          fontWeight: fontWeights.semiBold,
        }}
      >
        {file.name}
      </P>
      {/* Context Menu */}
      {contextMenuPosition &&
        createPortal(
          <Box
            style={{
              left: contextMenuPosition.x,
              top: contextMenuPosition.y,
              position: "fixed",
              background: colors.white,
              padding: 2,
              minWidth: 180,
              borderRadius,
              border: "solid 1px #0000002b",
              color: colors.black,
              zIndex: zIndexes.contextMenu,
            }}
            ref={dropdownRef}
          >
            {actions}
          </Box>,
          document.body
        )}
    </MediaFileBox>
  );
};

export default MediaFileItem;
