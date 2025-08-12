import LoadingAnimation from "@/components/LoadingAnimation";
import { toastSettings } from "@/constants";
import {
  borderRadius,
  Box,
  Button,
  Flex,
  fontWeights,
  H1,
  H3,
  Text,
  transitionCss,
  zIndexes,
} from "@/styles";
import { colors } from "@/styles/colors";
import { MediaFile } from "@/types";
import { createClient } from "@/utils/supabase/client";
import React, { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import styled from "styled-components";
import UploadItem from "../../UploadItem/";
import MediaFileItem from "./MediaFileItem";

const supabase = createClient();

const MainContainer = styled(Box)<{ isActiveDrop?: boolean }>`
  padding: 8px;
  gap: 16px;
  flex-wrap: wrap;
  flex: 1;
  align-items: flex-start;
  border-radius: ${borderRadius}px;
  border-width: 2px;
  border-color: ${({ isActiveDrop }) =>
    isActiveDrop ? colors.blue : "transparent"};
  border-style: ${({ isActiveDrop }) => (isActiveDrop ? "dashed" : "solid")};
  min-height: 200px;
`;

const MainWrapper = styled(Flex)`
  gap: 16px;
  flex-wrap: wrap;
  align-items: flex-start;
`;

const StyledForm = styled.form`
  padding: 12px;
  display: none; /* We hide this because we'll trigger file selection programmatically */
`;

const NysusUploader = styled(Box)<{ isExpanded: boolean }>`
  position: fixed;
  bottom: 0px;
  right: 0px;
  z-index: ${zIndexes.dropdown};
  width: ${({ isExpanded }) => (isExpanded ? "360px" : "360px")};
  height: ${({ isExpanded }) => (isExpanded ? "300px" : "50px")};
  background-color: ${colors.darkGrey100};
  //   background-color: #20262d;
  border-radius: 8px 8px 0px 0px;
  ${transitionCss}
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
  flex-direction: column;
  cursor: pointer;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  border: solid 1px #ffffff14;
  overflow-y: scroll;
`;

// This interface will track each file's upload info
interface UploadItem {
  id: string;
  file: File;
  progress: number;
  status: "pending" | "uploading" | "success" | "error";
  errorMessage?: string;
}

const MAX_MB = 4.25;

export default function MediaFiles({
  eventId,
  teamId,
  fetchFiles,
  files,
  setFiles,
}: {
  eventId: string;
  teamId: string;
  fetchFiles: () => void;
  files: MediaFile[];
  setFiles?: (file: MediaFile[]) => void;
}) {
  const [bigUploadQueue, setBigUploadQueue] = useState<UploadItem[]>([]);
  const [uploadQueue, setUploadQueue] = useState<UploadItem[]>([]);
  const [isLoading, setIsLoading] = useState(true); // New loading state

  const [isUploaderExpanded, setIsUploaderExpanded] = useState(false);

  const toggleUploaderSize = (e: React.MouseEvent) => {
    setIsUploaderExpanded((prev) => !prev);
  };

  // Controls the drag-and-drop highlighting state.
  const [isActiveDrop, setIsActiveDrop] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  /**
   * Fetch existing files from your API
   */

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true); // Set loading to true before fetching
      await fetchFiles();
      setIsLoading(false); // Set loading to false after fetching
    };

    fetchData();
  }, [fetchFiles]);
  function handleFileSelection(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);

      const regularItems: UploadItem[] = [];
      const bigItems: UploadItem[] = [];

      newFiles.forEach((file) => {
        const item: UploadItem = {
          id: file.name + Date.now(),
          file,
          progress: 0,
          status: "pending",
        };
        console.log(file.size, "omari", file.size > MAX_MB * 1024 * 1024, file);
        if (file.size > MAX_MB * 1024 * 1024) {
          // Goes to the "big" queue
          bigItems.push(item);
        } else {
          // Goes to the "regular" queue
          regularItems.push(item);
        }
      });

      if (regularItems.length > 0) {
        setUploadQueue((prev) => [...prev, ...regularItems]);
      }

      // Automatically upload if only one file is selected
      if (regularItems.length === 1) {
        uploadSingleFile(regularItems[0]);
      }

      if (bigItems.length > 0) {
        setBigUploadQueue((prev) => [...prev, ...bigItems]);
        // Automatically upload if only one big file is selected
        if (bigItems.length === 1) {
          uploadLargeFile(bigItems[0], teamId, eventId);
        }
      }
    }
  }

  /**
   * Remove a file from the upload queue
   */
  function handleRemoveFromQueue(id: string) {
    setUploadQueue((prev) => prev.filter((item) => item.id !== id));
  }

  function handleRemoveFromBigQueue(id: string) {
    setBigUploadQueue((prev) => prev.filter((item) => item.id !== id));
  }

  /**
   * Handle the drop of files from drag-and-drop
   */
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsActiveDrop(false);

    // if (e.dataTransfer.files) {
    //   const droppedFiles = Array.from(e.dataTransfer.files).map((file) => ({
    //     id: file.name + Date.now(),
    //     file,
    //     progress: 0,
    //     status: "pending" as const,
    //   }));

    //   setUploadQueue((prev) => [...prev, ...droppedFiles]);

    //   // Automatically upload if only one file is dropped
    //   if (droppedFiles.length === 1) {
    //     uploadSingleFile(droppedFiles[0]);
    //   }
    // }
    if (e.dataTransfer.files) {
      const newE = {
        ...e,
        target: {
          ...e.target,
          files: e.dataTransfer.files,
        },
      };
      //@ts-ignore
      handleFileSelection(newE);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsActiveDrop(true);
  };

  const handleDragLeave = () => {
    setIsActiveDrop(false);
  };

  /**
   * Core function to upload a single file with progress tracking
   */
  async function generateVideoThumbnail(videoFile: File): Promise<File> {
    return new Promise((resolve, reject) => {
      const video = document.createElement("video");
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      video.autoplay = false;
      video.muted = true;
      video.src = URL.createObjectURL(videoFile);

      video.onloadeddata = () => {
        // Seek to 3 seconds
        video.currentTime = 3;
      };

      video.onseeked = () => {
        // Set canvas size to match video dimensions
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        // Draw the current frame to canvas
        ctx?.drawImage(video, 0, 0, canvas.width, canvas.height);

        // Convert canvas to file
        canvas.toBlob(
          (blob) => {
            if (blob) {
              const thumbnailFile = new File(
                [blob],
                `${videoFile.name.split(".")[0]}_thumbnail.jpg`,
                { type: "image/jpeg" }
              );
              URL.revokeObjectURL(video.src);
              resolve(thumbnailFile);
            } else {
              reject(new Error("Failed to generate thumbnail"));
            }
          },
          "image/jpeg",
          0.7
        );
      };

      video.onerror = () => {
        URL.revokeObjectURL(video.src);
        reject(new Error("Error loading video"));
      };
    });
  }

  async function uploadSingleFile(uploadItem: UploadItem) {
    return new Promise<void>(async (resolve) => {
      const formData = new FormData();
      formData.append("files", uploadItem.file);
      formData.append("teamId", teamId);
      formData.append("eventId", eventId);

      // If file is video, generate and append thumbnail
      if (uploadItem.file.type.startsWith("video/")) {
        try {
          const thumbnail = await generateVideoThumbnail(uploadItem.file);
          formData.append("thumbnail", thumbnail);
        } catch (err) {
          console.error("Failed to generate thumbnail:", err);
        }
      }

      const xhr = new XMLHttpRequest();
      xhr.upload.addEventListener("progress", (event) => {
        if (event.lengthComputable) {
          const progress = Math.round((event.loaded * 100) / event.total);
          setUploadQueue((prev) =>
            prev.map((item) =>
              item.id === uploadItem.id ? { ...item, progress } : item
            )
          );
        }
      });

      xhr.addEventListener("load", () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          // Mark as success and remove from the queue
          setUploadQueue((prev) =>
            prev.filter((item) => item.id !== uploadItem.id)
          );
          fetchFiles(); // Fetch updated file list
          toast("Upload successful!", toastSettings); // Notify user of success
          resolve(); // Resolve the promise
        } else {
          // Handle specific error statuses for better feedback
          const errorMessage = `Upload failed with status ${xhr.status}`;
          toast(errorMessage, {
            ...toastSettings,
            type: "error",
          });
          setUploadQueue((prev) =>
            prev.filter((item) => item.id !== uploadItem.id)
          );
          resolve();
        }
      });

      xhr.addEventListener("error", () => {
        const errorMessage = "Upload error.";
        toast(errorMessage, {
          ...toastSettings,
          type: "error",
        });
        setUploadQueue((prev) =>
          prev.filter((item) => item.id !== uploadItem.id)
        );
        resolve();
      });

      // Mark item as uploading
      setUploadQueue((prev) =>
        prev.map((item) =>
          item.id === uploadItem.id ? { ...item, status: "uploading" } : item
        )
      );

      xhr.open("POST", "/api/media/upload");
      xhr.send(formData);
    });
  }

  async function uploadLargeFile(
    item: UploadItem,
    teamId: string,
    eventId: string
  ) {
    setBigUploadQueue((prev) =>
      prev.map((f) => (f.id === item.id ? { ...f, status: "uploading" } : f))
    );

    try {
      const sanitizedFileName = item.file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const fileKey = `teams/${teamId}/${eventId}/${sanitizedFileName}`;

      // If file is video, generate and upload thumbnail first
      if (item.file.type.startsWith("video/")) {
        try {
          const thumbnail = await generateVideoThumbnail(item.file);
          const thumbnailKey = `teams/${teamId}/${eventId}/thumbnails/${
            sanitizedFileName.split(".")[0]
          }_thumbnail.jpg`;

          await supabase.storage
            .from("projects")
            .upload(thumbnailKey, thumbnail, {
              cacheControl: "3600",
              upsert: false,
            });
        } catch (err) {
          console.error("Failed to generate/upload thumbnail:", err);
        }
      }

      // Directly upload to Supabase
      const { data, error } = await supabase.storage
        .from("projects")
        .upload(fileKey, item.file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (error) {
        throw error;
      }

      // Update status on success
      setBigUploadQueue((prev) =>
        prev.map((f) =>
          f.id === item.id ? { ...f, status: "success", progress: 100 } : f
        )
      );

      toast(`Large file ${item.file.name} uploaded!`, toastSettings);
      fetchFiles();
    } catch (err: any) {
      console.error(err);
      setBigUploadQueue((prev) =>
        prev.map((f) =>
          f.id === item.id
            ? { ...f, status: "error", errorMessage: err.message }
            : f
        )
      );
      toast(`Error uploading large file: ${err.message}`, {
        ...toastSettings,
        type: "error",
      });
    }
  }

  /**
   * Upload all files in the queue (in parallel or sequentially).
   * Below is a simple parallel approach.
   */
  async function handleUploadAll() {
    const promises = uploadQueue.map((item) =>
      item.status === "pending" || item.status === "error"
        ? uploadSingleFile(item)
        : Promise.resolve()
    );

    await Promise.all(promises);
    // After all are done, re-fetch the file list
    await fetchFiles();
  }

  async function handleUploadAllBig() {
    const pendingOrErrorItems = bigUploadQueue.filter(
      (item) => item.status === "pending" || item.status === "error"
    );

    await Promise.all(
      pendingOrErrorItems.map((item) => uploadLargeFile(item, teamId, eventId))
    );

    setBigUploadQueue([]);
  }

  function handleAll() {
    handleUploadAll();
    handleUploadAllBig();
  }

  /**
   * Retry uploading a single file (on error)
   */
  async function handleRetry(id: string) {
    const item = uploadQueue.find((item) => item.id === id);
    if (item) {
      await uploadSingleFile(item);
      // Re-fetch if it succeeded
      if (item.status === "success") {
        await fetchFiles();
      }
    }
  }

  /**
   * For existing files: Delete from the server
   */
  async function handleDelete(fileName: string) {
    try {
      const response = await fetch(
        `/api/media?teamId=${teamId}&eventId=${eventId}&fileName=${fileName}`,
        {
          method: "DELETE",
        }
      );
      const result = await response.json();
      if (response.ok) {
        toast(result.message, toastSettings);
        fetchFiles(); // Refresh the file list
      } else {
        throw new Error(result.error);
      }
    } catch (err: any) {
      toast(`Error: ${err.message}`, {
        ...toastSettings,
        type: "error",
      });
    }
  }

  /**
   * For existing files: Rename on the server
   */
  async function handleRename(oldFileName: string) {
    const newFileName = prompt("Enter new file name:", oldFileName);
    if (newFileName && newFileName !== oldFileName) {
      try {
        const response = await fetch(`/api/media`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            teamId,
            eventId,
            oldFileName,
            newFileName,
          }),
        });
        const result = await response.json();
        if (response.ok) {
          toast(result.message, toastSettings);
          fetchFiles(); // Refresh the file list
        } else {
          throw new Error(result.error);
        }
      } catch (err: any) {
        toast(`Error: ${err.message}`, {
          ...toastSettings,
          type: "error",
        });
      }
    }
  }

  return (
    <Flex
      style={{ flex: 1, flexDirection: "column", padding: 16, height: "100%" }}
    >
      <Box style={{ padding: 4 }}>
        <H1>Media & Files</H1>
        <Text>
          Use this to host files relevant to your project. Drag and drop or
          browse to select. Right click the files to download, share, delete and
          more.
        </Text>
      </Box>

      {/* Hidden form for file input */}
      <StyledForm>
        <input
          type="file"
          multiple
          ref={fileInputRef}
          onChange={handleFileSelection}
        />
      </StyledForm>

      {/* Buttons for file selection and uploading */}
      <Flex $gap={8} style={{ marginBottom: 16 }}>
        <Button
          onClick={() => fileInputRef.current?.click()}
          style={{
            marginLeft: "8px",
            width: "auto",
            padding: "8px 24px",
            alignSelf: "flex-start",
            fontWeight: fontWeights.bold,
          }}
          $dark
        >
          Select Files
        </Button>

        {(uploadQueue.length > 0 || bigUploadQueue.length > 0) && (
          <Button
            onClick={handleAll}
            style={{
              width: "auto",
              padding: "8px 24px",
              alignSelf: "flex-start",
              fontWeight: fontWeights.bold,
            }}
            $dark
          >
            Upload All
          </Button>
        )}
      </Flex>

      {/* Drag-and-drop area, where existing files are also displayed */}
      <MainContainer
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        isActiveDrop={isActiveDrop}
      >
        <Text style={{ marginBottom: 8 }}>
          {`Drag and drop here, or click "Select Files" above`}
        </Text>
        {isLoading ? (
          <Flex
            style={{
              justifyContent: "center",
              alignItems: "center",
              height: "100%",
            }}
          >
            <LoadingAnimation />
          </Flex>
        ) : (
          <MainWrapper>
            {files.map((file) => (
              <MediaFileItem
                file={file}
                key={file.id}
                onDelete={handleDelete}
                onRename={handleRename}
                teamId={teamId}
                eventId={eventId}
              />
            ))}
          </MainWrapper>
        )}
      </MainContainer>
      {(uploadQueue.length > 0 || bigUploadQueue.length > 0) && (
        <NysusUploader
          isExpanded={isUploaderExpanded}
          onClick={toggleUploaderSize}
        >
          <Flex
            style={{
              position: "sticky",
              top: 0,
              width: "100%",
              backdropFilter: "blur(12px)",
              // backgroundColor: "rgba(32, 38, 45, 0.8)", // Adjust the color and opacity as needed
              padding: 8, // Optional: Add padding for better appearance
              zIndex: 1,
              fontWeight: fontWeights.bold,
            }}
          >
            <H3>Uploader</H3>

            <Button
              onClick={handleAll}
              style={{
                width: "auto",
                padding: "8px 24px",
                fontWeight: fontWeights.bold,
                marginLeft: "auto",
              }}
            >
              Upload All
            </Button>
          </Flex>
          <Flex
            style={{
              padding: 8,
              gap: 2,
              flexDirection: "column",
              width: "100%",
            }}
          >
            {isUploaderExpanded &&
              uploadQueue.map((item) => (
                <UploadItem
                  key={item.id}
                  item={item}
                  handleRetry={handleRetry}
                  handleRemoveFromQueue={handleRemoveFromQueue}
                />
              ))}

            {bigUploadQueue.map((item) => (
              <UploadItem
                key={item.id}
                item={item}
                handleRemoveFromQueue={handleRemoveFromBigQueue}
                isBigUpload
              />
            ))}
          </Flex>
        </NysusUploader>
      )}
    </Flex>
  );
}

//todo: maybe import the client directly
