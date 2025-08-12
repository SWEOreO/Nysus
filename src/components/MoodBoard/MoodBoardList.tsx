"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { IoAdd, IoClose } from "react-icons/io5";
import styled from "styled-components";

import {
  createMoodboard,
  deleteMoodboard,
  fetchMoodboards,
} from "@/actions/boardActions";
import Fade from "@/components/Fade/Fade";
import NysusButton from "@/components/NysusButton";
import { useTeam } from "@/context/providers/TeamProvider";
import {
  borderRadius,
  Box,
  Button,
  colors,
  devices,
  FadeOverlay,
  Flex,
  fontSizes,
  fontWeights,
  H1,
  H2,
  P,
  transitionCss,
} from "@/styles";
import { FaShare, FaX } from "react-icons/fa6";
import { toast } from "react-toastify";
import InputField from "../InputField/InputField";

const Container = styled(Box)`
  overflow-y: auto;
  flex: 1;
  padding: 24px;
  color: ${colors.white};
  display: flex;
  flex-direction: column;
`;

const Title = styled(H1)`
  margin-bottom: 24px;
  font-weight: ${fontWeights.semiBold};
`;

const ContentLayout = styled(Flex)`
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
`;

const TitleSection = styled(Box)``;

const BoardsList = styled(Flex)`
  flex-direction: column;
  gap: 12px;
  width: 100%;
  @media ${devices.tablet} {
    flex-direction: row;
    flex-wrap: wrap;
  }
`;

const BoardItem = styled.a`
  text-decoration: none;
  display: block;
  list-style: none;
  background: ${colors.darkGrey100};
  border-radius: ${borderRadius}px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  border: 1px solid ${colors.darkGrey200};
  position: relative;
  height: 320px;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  ${transitionCss}
  overflow: hidden;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
    background: ${colors.nysusTransWhite};

    .board-actions {
      opacity: 1;
      transform: translateY(0);
    }
  }
  @media ${devices.tablet} {
    min-width: 300px;
    max-width: 420px;
  }
`;

const BoardImageBackground = styled.div<{ imageUrl?: string }>`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: ${colors.darkGrey200};
  background-image: ${(props) =>
    !props.imageUrl &&
    `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23333' fill-opacity='0.2' fill-rule='evenodd'/%3E%3C/svg%3E")`};
  background-size: ${(props) => (!props.imageUrl ? "100px 100px" : "cover")};
  background-position: center;
  opacity: ${(props) => (!props.imageUrl ? 0.15 : 1)};
  overflow: hidden;
`;

const BackgroundSvg = styled.svg`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0.3;
`;

const BackgroundImage = styled.image`
  width: 100%;
  height: 100%;
  transform: scale(1.1); /* Prevents blur edges from showing */
`;

const BoardImageRow = styled(Flex)`
  position: relative;
  width: 100%;
  height: 70%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(2, 1fr);
  padding: 8px 8px 0 8px;
  border-radius: 16px;
  overflow: hidden;
`;

const BoardImage = styled.div<{ imageUrl: string }>`
  width: 100%;
  height: 100%;
  background-image: url(${(props) => props.imageUrl});
  background-size: cover;
  background-position: center;BackButton
`;

const BoardButton = styled(Box)`
  background: none;
  border: none;
  cursor: pointer;
  color: ${colors.white};
  font-size: ${fontSizes.defaultPlus};
  text-align: left;
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
`;

const BoardTitle = styled(H1)`
  margin-bottom: 8px;

  font-size: ${fontSizes.medium};
  color: ${colors.white};
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.7);
`;

const CreateBoardButton = styled.button`
  background: ${colors.darkGrey100};
  border: 2px dashed ${colors.darkGrey100};
  border-radius: ${borderRadius}px;
  color: ${colors.lightGrey600};
  font-size: ${fontSizes.defaultPlus};
  padding: 16px;
  cursor: pointer;
  min-height: 220px;
  width: 100%;
  display: flex;
  align-self: stretch;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 8px;
  ${transitionCss}

  &:hover {
    background: ${colors.nysusTransWhite};
    border-color: ${colors.blue};
    color: ${colors.blue};
    transform: scale(1.03);
  }

  &:active {
    transform: scale(0.98);
  }
  @media ${devices.tablet} {
    max-width: 360px;
  }
`;

const EmptyState = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
  text-align: center;
  background: ${colors.darkGrey100};
  border-radius: ${borderRadius}px;
  margin-top: 24px;
`;

const LoadingContainer = styled(Box)`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
`;

const LoadingDot = styled(motion.div)`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: ${colors.blue};
  margin: 0 4px;
`;

const BoardActions = styled(Box)`
  position: relative;
  bottom: 0;
  z-index: 100;
  display: flex;
  gap: 8px;
  opacity: 0;
  transform: translateY(10px);
  transition: opacity 0.2s ease, transform 0.2s ease;
`;

interface MoodBoardType {
  preview_images: {
    file_key: string;
    id: string;
    moodboard_id: string;
    original_name: string;
    type: string;
    uploaded_at: string;
    url: string;
  }[];
  id: any;
  title: any;
  team_id: any;
  created_by: any;
  created_at: any;
  moodboard_files: any[];
}

interface MoodBoardListProps {
  initialBoards?: MoodBoardType[];
}

const MoodBoardList = ({ initialBoards = [] }: MoodBoardListProps) => {
  const [newBoardTitle, setNewBoardTitle] = useState("");
  const [boards, setBoards] = useState<MoodBoardType[]>(initialBoards);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const { selectedTeamId, userId } = useTeam();

  const fetchBoards = async () => {
    const boards = await fetchMoodboards(selectedTeamId ?? "");
    console.log({ boards });
    setBoards(boards as MoodBoardType[]);
    setIsLoading(false);
  };

  // Fetch moodboards for the selected team
  useEffect(() => {
    console.log("fetching boards");
    fetchBoards();
  }, [selectedTeamId]);

  const handleCreateBoard = async () => {
    if (!selectedTeamId) {
      console.error("No team selected");
      return;
    }

    if (newBoardTitle.trim()) {
      setIsCreating(true);
      try {
        const res = await createMoodboard(
          newBoardTitle,
          selectedTeamId,
          userId ?? ""
        );
        toast.success("Moodboard created successfully");
        setIsModalOpen(false);
        fetchBoards();
      } catch (error) {
        console.error("Unexpected error:", error);
      } finally {
        setIsCreating(false);
      }
    }
  };

  const renderLoading = () => (
    <LoadingContainer>
      <LoadingDot
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 0.8, repeat: Infinity, delay: 0 }}
      />
      <LoadingDot
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }}
      />
      <LoadingDot
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 0.8, repeat: Infinity, delay: 0.4 }}
      />
    </LoadingContainer>
  );

  const renderEmptyState = () => (
    <EmptyState>
      <P style={{ fontSize: fontSizes.large, marginBottom: 16 }}>
        No mood boards yet
      </P>
      <P style={{ color: colors.lightGrey600, marginBottom: 24 }}>
        Create your first mood board to start collecting inspiration
      </P>
      <NysusButton onClick={() => setIsModalOpen(true)}>
        Create Your First Board
      </NysusButton>
    </EmptyState>
  );

  return (
    <Container>
      <ContentLayout>
        <TitleSection>
          <Title>Mood Boards</Title>
          <Button
            onClick={() => setIsModalOpen(true)}
            style={{ marginBottom: 24 }}
          >
            Create New Board
          </Button>

          {isLoading
            ? renderLoading()
            : boards?.length === 0
            ? renderEmptyState()
            : null}
        </TitleSection>

        {!isLoading && boards?.length > 0 && (
          <BoardsList>
            {boards.map((board) => (
              <BoardItemComponent
                key={board.id}
                board={board}
                fetchBoards={fetchBoards}
              />
            ))}
            <CreateBoardButton onClick={() => setIsModalOpen(true)}>
              <IoAdd size={24} />
              <span>Create New Board</span>
            </CreateBoardButton>
          </BoardsList>
        )}
      </ContentLayout>

      <Fade show={isModalOpen}>
        <FadeOverlay onClick={() => setIsModalOpen(false)}>
          <Box
            onClick={(e) => e.stopPropagation()}
            style={{
              background: colors.darkGrey100,
              color: colors.white,
              borderRadius: borderRadius,
              boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
              padding: 24,
              width: "90%",
              maxWidth: 500,
              position: "relative",
              margin: "0 auto",
              alignSelf: "center",
            }}
          >
            <Flex
              style={{
                justifyContent: "center",
                alignItems: "flex-start",
                marginBottom: 24,
              }}
            >
              <H2
                style={{
                  fontSize: fontSizes.large,
                  fontWeight: fontWeights.semiBold,
                  margin: 0,
                }}
              >
                Create New Mood Board
              </H2>
              <button
                onClick={() => setIsModalOpen(false)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: colors.lightGrey600,
                  fontSize: 24,
                  cursor: "pointer",
                  display: "flex",
                  marginLeft: "auto",
                  alignItems: "flex-start",
                  justifyContent: "flex-start",
                }}
              >
                <IoClose />
              </button>
            </Flex>

            <InputField
              type="text"
              value={newBoardTitle}
              onChange={(e) => setNewBoardTitle(e.target.value)}
              placeholder="Enter board title"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter" && newBoardTitle.trim()) {
                  handleCreateBoard();
                }
              }}
            />

            <Flex style={{ justifyContent: "flex-end", marginTop: 24 }}>
              <Button
                onClick={handleCreateBoard}
                disabled={isCreating || !newBoardTitle.trim()}
              >
                {isCreating ? "Creating..." : "Create Board"}
              </Button>
              <Button
                onClick={() => setIsModalOpen(false)}
                style={{
                  marginRight: 12,
                  background: "transparent",
                  border: `1px solid ${colors.darkGrey100}`,
                }}
              >
                Cancel
              </Button>
            </Flex>
          </Box>
        </FadeOverlay>
      </Fade>
    </Container>
  );
};

const BoardItemComponent = ({
  board,
  fetchBoards,
}: {
  board: MoodBoardType;
  fetchBoards: () => Promise<void>;
}) => {
  const router = useRouter();
  const hasPreviewImages =
    board.preview_images && board.preview_images.length > 0;

  const handleShareClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const boardUrl = `${window.location.origin}/app/board/${board.id}`;
    navigator.clipboard
      .writeText(boardUrl)
      .then(() => {
        toast("Board link copied to clipboard");
      })
      .catch((err) => {
        console.error("Failed to copy: ", err);
        toast.error("Failed to copy link");
      });
  };

  const handleDeleteClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const result = await deleteMoodboard(board.id);
    if (result.success) {
      toast.success("Moodboard deleted successfully");
      fetchBoards();
    } else {
      toast.error("Failed to delete moodboard");
    }
    router.refresh();
  };

  return (
    <BoardItem key={board.id} href={`/app/board/${board.id}`}>
      <BoardImageBackground
        imageUrl={hasPreviewImages ? board.preview_images[0].url : undefined}
      >
        {hasPreviewImages && (
          <BackgroundSvg preserveAspectRatio="xMidYMid slice">
            <defs>
              <filter id={`blur-${board.id}`} x="0" y="0">
                <feGaussianBlur in="SourceGraphic" stdDeviation="10" />
              </filter>
            </defs>
            <BackgroundImage
              href={board.preview_images[0].url}
              filter={`url(#blur-${board.id})`}
            />
          </BackgroundSvg>
        )}
      </BoardImageBackground>
      {hasPreviewImages && (
        <BoardImageRow>
          {board.preview_images.slice(0, 6).map((file, index) => (
            <BoardImage key={index} imageUrl={file.url} />
          ))}
        </BoardImageRow>
      )}
      <BoardButton onClick={() => router.push(`/app/board/${board.id}`)}>
        <BoardTitle>{board.title}</BoardTitle>
        <BoardActions
          className="board-actions"
          onClick={(e) => e.stopPropagation()}
        >
          <Button
            onClick={handleShareClick}
            style={{
              padding: "6px 12px",
              minWidth: "auto",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              background: colors.darkGrey200,
            }}
          >
            <FaShare size={14} />
            Share
          </Button>
          <Button
            onClick={handleDeleteClick}
            style={{
              padding: "6px 12px",
              minWidth: "auto",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              background: colors.darkGrey200,
              color: colors.red,
            }}
          >
            <FaX size={14} />
            Delete
          </Button>
        </BoardActions>
      </BoardButton>
    </BoardItem>
  );
};
export default MoodBoardList;
