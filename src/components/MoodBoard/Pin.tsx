import { deletePin } from "@/actions/boardActions";
import { Box, Button, colors } from "@/styles";
import { PinType } from "@/types";
import { useState } from "react";
import styled from "styled-components";

const PinInfo = styled(Box)`
  position: absolute;
  inset: 0;
  opacity: 0;
  display: flex;
  background: rgba(0, 0, 0, 0.5);
  overflow: hidden;
  justify-content: space-between;
  align-items: flex-start;
  padding: 12px;
  flex-direction: column;
  transition: opacity 0.3s ease;
  border-radius: 8px;
`;

const PinElements = styled(Box)`
  width: 100%;
  height: auto;
  display: flex;
  overflow: hidden;
  flex-flow: row wrap;
  justify-content: space-between;
  gap: 8px;
`;

const Container = styled(Box)`
  width: 100%;
  position: relative;
  break-inside: avoid; /* Critical for CSS columns approach */
  margin-bottom: 16px; /* Added space between items */
  display: inline-block; /* Helps with proper column flow */
`;

const ImageContainer = styled(Box)`
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 8px;

  &:hover ${PinInfo} {
    opacity: 1;
  }
`;

const StyledImage = styled.img`
  width: 100%;
  height: auto;
  border-radius: 8px;
  display: block; /* Important for removing whitespace */
`;

const ImagePlaceholder = styled(Box)`
  width: 100%;
  background-color: #f0f0f0;
  border-radius: 8px;
`;

const PinComponent = ({
  pin,
  onRemove,
}: {
  pin: PinType;
  onRemove: () => void;
}) => {
  const [imageError, setImageError] = useState(false);

  const handleDelete = async () => {
    try {
      await deletePin(pin.moodboard_id, pin.id);
      onRemove();
      window.location.reload();
    } catch (error) {
      console.error("Error deleting pin:", error);
    }
  };

  return (
    <Container>
      <ImageContainer>
        {!imageError ? (
          <StyledImage
            src={pin.url}
            alt="Pin"
            width={pin.width || 300}
            height={pin.height || 300}
            style={{ objectFit: "cover" }}
            onError={() => setImageError(true)}
          />
        ) : (
          <ImagePlaceholder
            style={{
              aspectRatio: `${pin.width || 300}/${pin.height || 300}`,
              minHeight: 100,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            Failed to load image
          </ImagePlaceholder>
        )}
        <PinInfo>
          <PinElements>
            <Button onClick={handleDelete} style={{ background: colors.red }}>
              Remove
            </Button>
          </PinElements>
        </PinInfo>
      </ImageContainer>
    </Container>
  );
};

export default PinComponent;
