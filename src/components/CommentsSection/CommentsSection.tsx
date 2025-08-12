import { Box, colors, zIndexes } from "@/styles";

import { CommentType } from "@/types";
import styled, { keyframes } from "styled-components";
const padding = 24;

interface Props {
  show?: boolean;
  close?: () => void;
  addComment: (comment: CommentType) => void;
  comments: CommentType[];
}

export default function CommentsSection({
  show,
  close,
  comments,
  addComment,
}: Props) {
  return null;
  // const [commentText, setCommentText] = useState("");
  // const [visible, setVisible] = useState(show);

  // const { user } = useAuth();
  // const handleClick = (e: any) => {
  //   if (e.target !== e.currentTarget) {
  //     return;
  //   }

  //   close?.();
  // };

  // const submit = () => {
  //   // do somethign
  //   if (commentText !== "") {
  //     addComment({ user: user!, message: commentText, date: new Date() });
  //     setCommentText("");
  //   }
  // };
  // const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
  //   if (event.key === "Enter") {
  //     if (event.shiftKey) {
  //       setCommentText(commentText + "\n");
  //       return;
  //     }
  //     submit();
  //   }
  // };

  // const onChange = useCallback(
  //   (e: any) => {
  //     setCommentText(e.target.value);
  //   },
  //   [setCommentText]
  // );

  // const onAdd = useCallback((e: any) => {
  //   console.log("onAdd", e);
  // }, []);

  // const renderComments = useMemo(() => {
  //   return comments?.map(({ user, message, date }, index) => (
  //     <Comment user={user} comment={message} date={date} key={index} />
  //   ));
  // }, [comments]);

  // useEffect(() => {
  //   if (show) {
  //     setVisible(true);
  //   }
  // }, [show]);

  // const handleAnimationEnd = () => {
  //   if (!show) {
  //     setVisible(false);
  //   }
  // };

  // if (!visible) {
  //   return null;
  // }

  // return (
  //   <Container
  //     onClick={handleClick}
  //     show={show}
  //     onAnimationEnd={handleAnimationEnd}
  //   >
  //     <ContentContainer>
  //       <StickyHeader>
  //         <H2>Comments</H2>
  //         <MonoTextSmall>52 Comments</MonoTextSmall>
  //       </StickyHeader>
  //       <CommentsList>{renderComments}</CommentsList>
  //       <StickyBottom>
  //         <Input
  //           value={commentText}
  //           onChange={onChange}
  //           placeholder="Add a comment...."
  //           // @ts-ignore
  //           style={{ ...commentInputStyle.input }}
  //           onKeyDown={(e) => handleKeyDown(e)}
  //         />

  //         <CircleButton
  //           style={{ flex: "none", background: colors.blue }}
  //           onClick={onAdd}
  //         >
  //           <FaAngleUp size={16} color={"white"} onClick={submit} />{" "}
  //         </CircleButton>
  //       </StickyBottom>
  //     </ContentContainer>
  //   </Container>  );
}

const slideInFromRight = keyframes`
  0% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(0);
  }
`;

const slideOutFromRight = keyframes`

  0% {
    transform: translateX(0%);
  }

  100% {
    transform: translateX(100%);
  }
`;

const Container = styled.div<{ show?: boolean }>`
  position: fixed;
  width: 100%;
  height: 100vh;
  top: 0;
  left: 0;

  overflow-y: auto;
  display: flex;
  flex-direction: row;
  justify-content: flex-end;

  z-index: ${zIndexes.comments};
  // transform: translateX(100%);
  animation: ${({ show }) => (show ? slideInFromRight : slideOutFromRight)}
    0.25s ease-in-out;
  animation-fill-mode: forwards;
`;

const ContentContainer = styled(Box)`
  padding: ${padding * 1.2}px 0 ${padding}px;
  box-shadow: rgba(0, 0, 0, 0.1) -4px 9px 25px -6px;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);

  background: rgba(255, 255, 255, 0.96);
  flex: 1;
  max-width: 480px;
  margin-left: auto;
  display: flex;
  flex-direction: column;
  color: ${colors.black};
`;
const StickyHeader = styled.div`
  position: sticky;
  top: 0;
  padding: ${padding}px ${padding}px;
  width: 100%;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  color: ${colors.black};
  display: block;
  border-bottom: solid 1px rgba(0, 0, 0, 0.039);
  z-index: 1;
  background: #ffffffd1;
`;

const StickyBottom = styled.div`
  position: sticky;
  bottom: 0;
  margin-top: auto;
  padding: ${padding}px;
  width: 100%;
  backdrop-filter: blur(4px);
  color: ${colors.black};
  display: block;
  z-index: 1;
  background: #ffffffd1;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 12px;
`;

const CommentsList = styled(Box)`
  padding: 12px ${padding}px;
  flex: 1;
`;
