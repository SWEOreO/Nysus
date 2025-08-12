"use client";
import {
  editMoodboardDescription,
  editMoodboardTitle,
  getMoodBoard,
} from "@/actions/boardActions";
import LoadingAnimation from "@/components/LoadingAnimation";
import { MoodBoardUploadItem } from "@/components/UploadItem";
import { descPlaceholder, titlePlaceholder, toastSettings } from "@/constants";
import {
  Box,
  Button,
  EditorContainer,
  Flex,
  P,
  colors,
  editorPadding,
  fontSizes,
  messagesPadding,
  transitionCss,
} from "@/styles";
import { MoodBoardType } from "@/types";
import { makePinObj } from "@/utils";
import { debounce } from "lodash";
import Link from "next/link";
import React, { ChangeEvent, useEffect, useRef, useState } from "react";
import { FaArrowLeft } from "react-icons/fa6";
import { toast } from "react-toastify";
import styled from "styled-components";
import InputField from "../InputField/InputField";
import PinComponent from "./Pin";

interface UploadQueueItem {
  id: string;
  file: File;
  progress: number;
  status: "pending" | "uploading" | "success" | "error";
  errorMessage?: string;
}

const MoodBoard = ({ board }: { board: MoodBoardType }) => {
  const [initialBoard, setInitialBoard] = useState(board);
  const [isActiveDrop, setIsActiveDrop] = useState(false);
  const [uploadQueue, setUploadQueue] = useState<UploadQueueItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploaderExpanded, setIsUploaderExpanded] = useState(false);
  const urlInputRef = useRef<HTMLInputElement>(null);
  const [boardTitle, setBoardTitle] = useState(board.title);
  const [description, setDescription] = useState(board.description);

  // Create a memoized debounced function that persists between renders
  const debouncedUpdateDescription = useRef(
    debounce(async (boardId: string, description: string) => {
      const res = await editMoodboardDescription(boardId, description);
      if (res.success) {
        toast("Description updated successfully!", toastSettings);
      } else {
        toast("Failed to update description", {
          ...toastSettings,
          type: "error",
        });
      }
    }, 500)
  ).current;

  // Create a memoized debounced function for title updates
  const debouncedUpdateTitle = useRef(
    debounce(async (boardId: string, title: string) => {
      const res = await editMoodboardTitle(boardId, title);
      if (res.success) {
        toast("Title updated successfully!", toastSettings);
      } else {
        toast("Failed to update title", {
          ...toastSettings,
          type: "error",
        });
      }
    }, 500)
  ).current;

  // Add useEffect for periodic board updates
  useEffect(() => {
    const fetchBoardData = async () => {
      try {
        const res = await getMoodBoard(board.id);
        setInitialBoard(res);
      } catch (error) {
        console.error("Error fetching board data:", error);
      }
    };

    // Initial fetch
    fetchBoardData();

    // Set up interval for periodic updates (every 5 minutes)
    const intervalId = setInterval(fetchBoardData, 5 * 60 * 1000);

    // Clean up interval on component unmount
    return () => clearInterval(intervalId);
  }, [board.id]);

  const { pins } = initialBoard;

  const addPin = (pin: any) => {
    setInitialBoard((prev) => ({
      ...prev,
      pins: [...prev.pins, pin],
    }));
  };

  const removePin = (pinId: string | number) => {
    setInitialBoard((prev) => ({
      ...prev,
      pins: prev.pins.filter((pin) => {
        // Handle both string and number IDs
        return pin.id !== pinId && String(pin.id) !== String(pinId);
      }),
    }));
  };

  const mappedPins = pins.map((pin: any, index: number) => (
    <PinComponent
      key={pin.id || index}
      pin={pin}
      onRemove={() => removePin(pin.id || index)}
    />
  ));

  const toggleUploaderSize = (e: React.MouseEvent) => {
    if (e.currentTarget === e.target) {
      setIsUploaderExpanded((prev) => !prev);
    }
  };

  const handleTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setBoardTitle(e.target.value);
    // Call the persistent debounced function
    debouncedUpdateTitle(board.id, e.target.value);
  };

  const handleDescChange = async (e: ChangeEvent<HTMLInputElement>) => {
    setDescription(e.target.value);
    // Call the persistent debounced function
    debouncedUpdateDescription(board.id, e.target.value);
  };

  const handleFileSelection = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      const queueItems: UploadQueueItem[] = newFiles.map((file) => ({
        id: file.name + Date.now(),
        file,
        progress: 0,
        status: "pending",
      }));

      setUploadQueue((prev) => [...prev, ...queueItems]);

      if (queueItems.length === 1) {
        uploadSingleFile(queueItems[0]);
      }
    }
  };

  const handleUrlSubmit = async () => {
    if (!imageUrl) return;

    setLoading(true);

    // Create an optimistic pin with a temporary ID
    const optimisticPinId = `temp-${Date.now()}-${Math.random()
      .toString(36)
      .substring(2, 9)}`;
    const optimisticPin = makePinObj({
      width: 0,
      height: 0,
      url: imageUrl,
      id: optimisticPinId,
    });

    // Add the optimistic pin to the UI immediately
    addPin(optimisticPin);

    try {
      // Create a temporary image element to get dimensions
      const img = new Image();
      img.crossOrigin = "anonymous";

      const loadPromise = new Promise((resolve, reject) => {
        img.onload = () => resolve(null);
        img.onerror = () => reject(new Error("Failed to load image"));
      });

      img.src = imageUrl;
      await loadPromise;

      removePin(optimisticPinId);

      // Add the pin with correct dimensions
      const newPin = makePinObj({
        width: img.naturalWidth,
        height: img.naturalHeight,
        url: imageUrl,
      });

      addPin(newPin);
      toast("Pin added successfully!", toastSettings);
      setImageUrl("");
      setShowUrlInput(false);
    } catch (error: any) {
      // Find and remove the optimistic pin on error
      const optimisticPinIndex = pins.findIndex(
        (p) => p.id === optimisticPinId
      );
      if (optimisticPinIndex !== -1) {
        removePin(optimisticPinIndex);
      }

      toast(`Error adding image: ${error.message}`, {
        ...toastSettings,
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const uploadSingleFile = async (item: UploadQueueItem) => {
    setUploadQueue((prev) =>
      prev.map((f) => (f.id === item.id ? { ...f, status: "uploading" } : f))
    );

    try {
      if (!board.teamId) {
        toast("Team ID is missing. Please ensure you're part of a team.", {
          ...toastSettings,
          type: "error",
        });
        throw new Error(
          "Team ID is missing. Please ensure you're part of a team."
        );
      }

      // Create a temporary object URL for the local file
      const localFileUrl = URL.createObjectURL(item.file);

      // Create an optimistic pin with a temporary ID
      const optimisticPinId = `temp-${Date.now()}-${Math.random()
        .toString(36)
        .substring(2, 9)}`;
      const optimisticPin = makePinObj({
        width: 0,
        height: 0,
        url: localFileUrl,
        id: optimisticPinId,
      });

      // Add the optimistic pin to the UI immediately
      addPin(optimisticPin);

      const formData = new FormData();
      formData.append("files", item.file);
      formData.append("teamId", board.teamId);
      formData.append("moodboardId", initialBoard.id);

      const xhr = new XMLHttpRequest();

      xhr.upload.addEventListener("progress", (event) => {
        if (event.lengthComputable) {
          const progress = Math.round((event.loaded * 100) / event.total);
          setUploadQueue((prev) =>
            prev.map((f) => (f.id === item.id ? { ...f, progress } : f))
          );
        }
      });

      xhr.addEventListener("load", async () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          const response = JSON.parse(xhr.responseText);
          const uploadedFile = response.files[0];

          // Find the index of the optimistic pin to remove it

          removePin(optimisticPinId);

          // Then add the real pin with the server URL
          const newPin = makePinObj({
            width: uploadedFile.width || 0,
            height: uploadedFile.height || 0,
            url: uploadedFile.url,
          });

          addPin(newPin);
          setUploadQueue((prev) => prev.filter((f) => f.id !== item.id));
          toast("Pin added successfully!", toastSettings);
        } else {
          // Find and remove the optimistic pin on error
          removePin(optimisticPinId);
          const errorMessage = `Upload failed with status ${xhr.status}. ${xhr.responseText}`;
          toast(errorMessage, {
            ...toastSettings,
            type: "error",
          });
          setUploadQueue((prev) => prev.filter((f) => f.id !== item.id));
          throw new Error(errorMessage);
        }
      });

      xhr.addEventListener("error", () => {
        // Find and remove the optimistic pin on error
        removePin(optimisticPinId);

        const errorMessage = "Network error occurred during upload";
        toast(errorMessage, {
          ...toastSettings,
          type: "error",
        });
        setUploadQueue((prev) => prev.filter((f) => f.id !== item.id));
        throw new Error(errorMessage);
      });

      xhr.open("POST", "/api/media/upload/moodboard");
      xhr.send(formData);
    } catch (error: any) {
      setUploadQueue((prev) => prev.filter((f) => f.id !== item.id));
      toast(`Upload error: ${error.message}`, {
        ...toastSettings,
        type: "error",
      });
    }
  };

  const handleUploadAll = async () => {
    const promises = uploadQueue
      .filter((item) => item.status === "pending" || item.status === "error")
      .map((item) => uploadSingleFile(item));

    await Promise.all(promises);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsActiveDrop(false);

    if (e.dataTransfer.files) {
      const newFiles = Array.from(e.dataTransfer.files);
      const queueItems: UploadQueueItem[] = newFiles.map((file) => ({
        id: file.name + Date.now(),
        file,
        progress: 0,
        status: "pending",
      }));

      setUploadQueue((prev) => [...prev, ...queueItems]);

      if (queueItems.length === 1) {
        uploadSingleFile(queueItems[0]);
      }
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsActiveDrop(true);
  };

  const handleDragLeave = () => {
    setIsActiveDrop(false);
  };

  const handleRetry = (id: string) => {
    const item = uploadQueue.find((item) => item.id === id);
    if (item) {
      uploadSingleFile(item);
    }
  };

  const handleRemoveFromQueue = (id: string) => {
    setUploadQueue((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <>
      <EditorContainer
        style={{
          flexDirection: "column",
          padding: `${editorPadding}px ${messagesPadding}px`,
        }}
      >
        <Flex style={{ width: "100%", marginBottom: 16 }}>
          <Link href="/app/board" passHref>
            <BackButton>
              <FaArrowLeft size={24} style={{ color: colors.blue2 }} />
              All Boards
            </BackButton>
          </Link>
        </Flex>

        <InputField
          style={{ fontSize: fontSizes.large, color: colors.white }}
          label="title"
          placeholder={titlePlaceholder}
          value={boardTitle}
          onChange={handleTitleChange}
          name="title"
        />
        <Box style={{ marginTop: 12 }} />
        <InputField
          label="description"
          placeholder={descPlaceholder}
          value={description}
          onChange={handleDescChange}
          name="desc"
        />

        <Flex $gap={8} style={{ marginTop: 16, marginBottom: 16 }}>
          <Button
            onClick={() => fileInputRef.current?.click()}
            style={{
              width: "auto",
              padding: "8px 24px",
              fontWeight: "bold",
            }}
          >
            Add Images
          </Button>

          <Button
            onClick={() => setShowUrlInput(!showUrlInput)}
            style={{
              width: "auto",
              padding: "8px 24px",
              fontWeight: "bold",
            }}
          >
            Add by URL
          </Button>

          {uploadQueue.length > 0 && (
            <Button
              onClick={handleUploadAll}
              style={{
                width: "auto",
                padding: "8px 24px",
                fontWeight: "bold",
              }}
            >
              Upload All
            </Button>
          )}
        </Flex>

        {showUrlInput && (
          <Flex $gap={8} style={{ marginBottom: 16 }}>
            <InputField
              style={{ flex: 1 }}
              placeholder="Enter image URL"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              ref={urlInputRef}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleUrlSubmit();
                }
              }}
            />
            <Button
              onClick={handleUrlSubmit}
              style={{ width: "auto", padding: "8px 24px" }}
              disabled={!imageUrl}
            >
              Add
            </Button>
          </Flex>
        )}

        <input
          type="file"
          multiple
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFileSelection}
          style={{ display: "none" }}
        />

        <DropContainer
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          isActiveDrop={isActiveDrop}
        >
          <Box style={{ width: "100%", paddingTop: 24 }}>
            <PinGrid>{loading ? <LoadingAnimation /> : mappedPins}</PinGrid>
          </Box>
        </DropContainer>

        {/* <ActionSideColumn
          setShowComments={setShowComments}
          showComments={showComments}
          comments={comments ?? []}
          addComment={(c: any) => addComment(c)}
        /> */}
      </EditorContainer>

      {uploadQueue.length > 0 && (
        <UploaderPanel isExpanded={isUploaderExpanded}>
          <Flex
            style={{
              padding: 8,
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: `1px solid ${colors.lightGrey600}`,
            }}
            onClick={toggleUploaderSize}
          >
            <P>Uploads</P>
            <Button onClick={handleUploadAll}>Upload All</Button>
          </Flex>

          <Flex
            style={{
              padding: 8,
              gap: 8,
              flexDirection: "column",
            }}
          >
            {uploadQueue.map((item) => (
              <MoodBoardUploadItem
                key={item.id}
                fileName={item.file.name}
                progress={item.progress}
                status={item.status}
                onRetry={() => handleRetry(item.id)}
                onRemove={() => handleRemoveFromQueue(item.id)}
              />
            ))}
          </Flex>
        </UploaderPanel>
      )}
    </>
  );
};

const DropContainer = styled(Box)<{ isActiveDrop: boolean }>`
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 16px 2px;
  border: 2px dashed
    ${(props) => (props.isActiveDrop ? colors.blue : "transparent")};
  transition: border-color 0.2s ease;
`;

const PinGrid = styled(Box)`
  width: 100%;
  column-count: 4; /* Default for larger screens */
  column-gap: 16px;

  /* Responsive column counts */
  @media (max-width: 1200px) {
    column-count: 3;
  }

  @media (max-width: 900px) {
    column-count: 2;
  }

  @media (max-width: 600px) {
    column-count: 1;
  }
`;

const UploaderPanel = styled(Box)<{ isExpanded: boolean }>`
  position: fixed;
  bottom: 0;
  right: 0;
  width: 360px;
  height: ${(props) => (props.isExpanded ? "300px" : "50px")};
  background-color: ${colors.darkGrey100};
  border-radius: 8px 8px 0 0;
  transition: height 0.3s ease;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  z-index: 1000;
`;

const BackButton = styled.a`
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${colors.white};
  text-decoration: none;
  padding: 8px 0;
  cursor: pointer;
  ${transitionCss}
  font-size: ${fontSizes.small};

  &:hover {
    opacity: 0.8;
  }
`;

export default MoodBoard;
