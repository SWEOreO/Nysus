// ImageUploader.tsx
import {
  Box,
  Button,
  H2,
  Text,
  borderRadius,
  colors,
  fontSizes,
  fontWeights,
} from "@/styles";
import { convertToRGBA } from "@/utils";
import React, { RefObject, useCallback, useEffect, useRef } from "react";
import styled from "styled-components";
import Input from "../Input";

const margin = 12;

interface Props {
  searchValue?: string;
  imageSrc: string | ArrayBuffer | null;
  setImageSrc: (a: any) => void;
  inputValue: string;
  setInputValue: (s: string) => void;
  handleCancel: () => void;
  handleAdd: (a: any) => void;
  imgRef?: RefObject<HTMLImageElement>;
  loading?: boolean;
}

const ImageUploader = ({
  imageSrc,
  setImageSrc,
  inputValue,
  setInputValue,
  handleCancel,
  handleAdd,
  imgRef,
}: Props) => {
  const pasteAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      const file = event.dataTransfer.files[0];
      if (file && file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = async () => {
          setImageSrc(reader.result);
        };
        reader.readAsDataURL(file);
      }
    },
    [setImageSrc]
  );

  const handlePaste = useCallback(
    (event: React.ClipboardEvent<HTMLInputElement>) => {
      const url = event.clipboardData.getData("text");
      if (url) {
        setImageSrc(url);
        setInputValue(url);
      }
    },
    [setImageSrc, setInputValue]
  );

  const handlePasteContainer = useCallback(
    (event: React.ClipboardEvent<HTMLInputElement>) => {
      const url = event.clipboardData.getData("text");

      if (url) {
        setImageSrc(url);
      }
      pasteAreaRef.current?.focus();
    },
    [setImageSrc]
  );

  const handleUrlChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setInputValue(event.target.value);
    },
    [setInputValue]
  );

  const handleHiddenInputChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) {
        const fileUrl = URL.createObjectURL(file);
        setImageSrc(fileUrl);
      }
    },
    [setImageSrc]
  );

  const handleClick = useCallback(() => {
    inputRef.current?.click();
    pasteAreaRef.current?.focus();
  }, [pasteAreaRef]);

  useEffect(() => {
    if (pasteAreaRef.current) {
      pasteAreaRef?.current?.focus();
    }
  }, []);

  return (
    <Container>
      <H2
        style={{
          margin: "auto",
          marginBottom: 12,
          fontSize: fontSizes.large,
        }}
      >
        Add Image
      </H2>
      <DropArea
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onPaste={handlePasteContainer}
        onClick={handleClick}
        ref={pasteAreaRef}
      >
        {!imageSrc && <Text> Drag an image here or upload a file </Text>}
        {imageSrc && (
          <ImagePreview src={imageSrc as string} alt="Preview" ref={imgRef} />
        )}
        <input
          type="file"
          ref={inputRef}
          style={{ display: "none" }}
          name="myImage"
          accept="image/png, image/gif, image/jpeg"
          onChange={handleHiddenInputChange}
        />
      </DropArea>
      <Text
        style={{
          marginTop: margin,
          marginBottom: margin,
          color: convertToRGBA(colors.black, 0.5),
        }}
      >
        or
      </Text>
      <Input
        type="text"
        placeholder="Paste image URL here"
        onPaste={handlePaste}
        onChange={handleUrlChange}
        style={inputStyles}
        value={inputValue}
      />

      <BottomRow>
        <StyledButton
          disabled={imageSrc === null || imageSrc === ""}
          style={{ flex: 1 }}
          onClick={handleAdd}
        >
          Add
        </StyledButton>
        <StyledCancelButton style={{ flex: 1 }} onClick={handleCancel}>
          Cancel
        </StyledCancelButton>
      </BottomRow>
    </Container>
  );
};

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  max-width: 720px;
  border: 1px solid rgba(0, 0, 0, 0.38);
  border-radius: ${borderRadius}px;
  background: ${colors.white};
  color: ${colors.black};
  padding: 48px 32px;
  margin: auto;
`;
export const StyledButton = styled(Button)`
  font-size: ${fontSizes.mediumSmall};
  min-width: 100px;
  padding: 8px 12px;
  text-align: center;
  border: solid 1px;
  border-color: ${convertToRGBA(colors.blue, 0.15)};
  background: ${convertToRGBA(colors.blue, 0.1)};
  color: ${colors.black};
  font-weight: ${fontWeights.medium};

  &:disabled {
    background: ${convertToRGBA(colors.black, 0.4)};
    color: ${convertToRGBA(colors.black, 0.74)};
    cursor: not-allowed;
  }
`;

export const StyledCancelButton = styled(StyledButton)`
  text-align: center;
  border-color: rgba(0, 0, 0, 0.02);
  background: ${convertToRGBA(colors.black, 0.09)};
  color: ${colors.black};
  border-color: ${convertToRGBA(colors.blue, 0.09)};
`;

const DropArea = styled.div`
  cursor: pointer;
  width: 100%;
  min-height: 200px;
  padding: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid ${colors.blue};
  background: ${convertToRGBA(colors.blue, 0.08)};
  border-radius: ${borderRadius}px;
  margin-bottom: 12px;
  text-align: center;
  box-shadow: rgba(50, 50, 93, 0.25) 0px 50px 100px -20px,
    rgba(0, 0, 0, 0.3) 0px 30px 60px -30px;
`;

const ImagePreview = styled.img`
  width: 100%;
  max-height: 300px;
  object-fit: scale-down;
`;

const inputStyles = {
  background: "rgba(0, 0, 0, 0.06)",
  border: "rgba(0, 0, 0, 0.14)",
  width: "100%",
  borderRadius: 8,
};

const BottomRow = styled(Box)`
  margin-top: ${margin}px;
  width: 100%;
  display: flex;
  gap: ${margin}px;
  flex-flow: row wrap;
  align-items: center;
  justify-content: flex-end;
`;

export default ImageUploader;
