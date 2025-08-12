"use client";
import {
  Box,
  devices,
  Flex,
  fontSizes,
  fontWeights,
  transitionCss,
  zIndexes,
} from "@/styles";
import { colors } from "@/styles/colors";
import { P } from "@/styles/text";
import { EventLink } from "@/types";
import { isValidUrl, truncate } from "@/utils";
import { FileOutlined } from "@ant-design/icons";
import { Dropdown, MenuProps } from "antd";
import { Ellipsis } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import styled from "styled-components";

const minHeight = 175;

const Container = styled.a`
  width: 100%;
  color: ${colors.offWhite};
  background: ${colors.darkGrey};
  border-radius: 12px;
  border: solid 1px ${colors.darkGrey100};
  overflow: hidden;
  display: flex;
  justify-content: flex-end;
  flex-direction: column;
  box-shadow: rgba(0, 0, 0, 0.04) 0px 3px 5px;
  ${transitionCss}
  max-width: 260px;

  flex: 1 1 auto;
  max-height: ${minHeight}px;

  @media ${devices.tablet} {
    max-width: 300px;
  }
`;
const Wrapper = styled(Box)`
  padding: 12px;
  background: linear-gradient(to top, #00000075 31%, #00000000 120%);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);

  top: 1px;
`;
const StyledImg = styled.img`
  width: 100%;
  object-fit: cover;
  height: 200px;
  z-index: 0;
  position: absolute;
  z-index: 0;
`;

const AppLink = ({
  link,
  updateEventLink,
  deleteEventLink,
  isDocument,
}: {
  link: EventLink;
  updateEventLink: (ewEvent: EventLink) => void;
  deleteEventLink: () => void;
  isDocument?: boolean;
}) => {
  const [preview, setPreview] = useState<EventLink>(link);

  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const res = await fetch(
          `/api/metadata?url=${encodeURIComponent(link.url)}`
        );
        const data = await res.json();
        setPreview({
          ...preview,
          title: data.title,
          description: data.description,
          imgUrl: data["og:image"],
          url: link.url,
        });

        const updatedLink = {
          title: data.title,
          description: data.description,
          imgUrl: data["og:image"],
          url: link.url,
        };
        if (!preview.title) {
          updateEventLink({ ...preview, ...updatedLink });
          setPreview({
            ...preview,
            title: data.title,
            description: data.description,
            imgUrl: data["og:image"],
            url: link.url,
          });
        }
      } catch (error) {
        console.error("Error fetching metadata:", error);
      }
    };
    if (!link.title) {
      fetchMetadata();
    }
  }, [link.url]);

  const items: MenuProps["items"] = useMemo(
    () => [
      {
        key: "1",
        label: <Box onClick={() => deleteEventLink()}>Delete</Box>,
        danger: true,
      },
    ],
    [deleteEventLink]
  );

  const style = preview ? { minHeight } : {};
  const isValid = useMemo(() => isValidUrl(link.url), [link.url, isValidUrl]);
  return (
    <Container href={isValid ? link.url : ""} target="_blank" style={style}>
      <Flex style={{ marginBottom: "auto", padding: 8 }}>
        {isDocument && (
          <Box>
            <FileOutlined
              style={{
                fontSize: 24,
                color: colors.white,
                marginBottom: 12,
              }}
            />
          </Box>
        )}
        <Box
          onClick={(e) => e.preventDefault()}
          style={{
            background: "#00000033",
            borderRadius: 8,
            padding: 0,
            marginLeft: "auto",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: zIndexes.dropdown,
          }}
        >
          <Dropdown
            menu={{ items }}
            overlayStyle={
              {
                // background: colors.darkGrey100,
              }
            }
          >
            <Ellipsis style={{ color: colors.white, fontSize: 6 }} />
          </Dropdown>
        </Box>
      </Flex>
      {preview.title ? (
        <>
          <StyledImg src={preview.imgUrl} alt={preview.title} />
          <Wrapper>
            <P
              style={{
                fontWeight: fontWeights.semiBold,
                fontSize: fontSizes.mediumSmall,
              }}
            >
              {preview.title}
            </P>
            <P
              style={{
                fontWeight: fontWeights.light,
                fontSize: fontSizes.small,
              }}
            >
              {truncate(preview.description, 60)}
            </P>
          </Wrapper>
        </>
      ) : (
        <Wrapper>
          <P>{link.url}</P>
        </Wrapper>
      )}
    </Container>
  );
};

export default AppLink;
