import useClickOutside from "@/hooks/useClickOutside";
import { fontSizes, fontWeights, zIndexes } from "@/styles";
import React, { useCallback, useEffect, useRef, useState } from "react";
import styled from "styled-components";

interface AutocompleteTextareaProps {
  tags: string[];
  label?: string;
  content: string;
  setContent: (content: string) => void;
}

const AutocompleteTextarea: React.FC<AutocompleteTextareaProps> = ({
  tags,
  label = "",
  content,
  setContent,
}) => {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [suggestionIndex, setSuggestionIndex] = useState(0);
  const [triggerIdx, setTriggerIdx] = useState(-1);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const ref = useRef(null);

  const closeCallBack = useCallback(() => {
    setSuggestions([]);
  }, [setSuggestions]);

  useClickOutside(ref, closeCallBack);

  useEffect(() => {
    if (triggerIdx > -1) {
      const searchText = content.slice(triggerIdx + 1).split(/\s+/)[0];
      const filteredSuggestions = tags.filter((tag) =>
        tag.toLowerCase().startsWith(searchText.toLowerCase())
      );
      setSuggestions(filteredSuggestions);
      setSuggestionIndex(0);
    } else {
      setSuggestions([]);
    }
  }, [content, triggerIdx, tags]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value;
    setContent(newContent);

    const cursorPosition = e.target.selectionStart;
    const textBeforeCursor = newContent.slice(0, cursorPosition);
    const words = textBeforeCursor.split(/\s+/);
    const lastWord = words[words.length - 1];

    if (lastWord.startsWith("@") && lastWord.length >= 1) {
      const lastAtIndex = textBeforeCursor.lastIndexOf("@");
      setTriggerIdx(lastAtIndex);
    } else {
      setTriggerIdx(-1);
    }
  };

  const insertTag = (tag: string) => {
    const beforeInsertion = content.slice(0, triggerIdx);
    const afterInsertion = content.slice(triggerIdx).replace(/^@\w*/, "");
    const newContent = beforeInsertion + "@" + tag + afterInsertion;
    setContent(newContent);
    setTriggerIdx(-1);
    textareaRef.current?.focus();
  };

  return (
    <Container>
      <Label>{label}</Label>
      <Textarea
        ref={textareaRef}
        value={content}
        onChange={handleChange}
        placeholder="Start typing... Use @ to tag field names"
      />
      {suggestions.length > 0 && (
        <Suggestions ref={ref}>
          {suggestions.map((suggestion, index) => (
            <SuggestionItem
              key={suggestion}
              onClick={() => insertTag(suggestion)}
            >
              {suggestion}
            </SuggestionItem>
          ))}
        </Suggestions>
      )}
    </Container>
  );
};

const Container = styled.div`
  position: relative;
  margin-bottom: 16px;
`;

const Textarea = styled.textarea`
  width: 100%;
  height: 250px;
  padding: 10px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
  resize: none;
  border-radius: 8px;
  font-family: inherit;
`;

const Suggestions = styled.ul`
  position: absolute;
  background: white;
  border: 1px solid #ccc;
  border-radius: 4px;
  list-style-type: none;
  padding: 0;
  margin: 0;
  max-height: 150px;
  overflow-y: auto;
  z-index: ${zIndexes.contextMenu - 1};
  width: 100%;
  box-shadow: rgba(100, 100, 111, 0.2) 0px 7px 29px 0px;
`;

const SuggestionItem = styled.li`
  padding: 8px 12px;
  cursor: pointer;
  &:hover {
    background-color: #f0f0f0;
  }
`;

const Label = styled.label`
  font-size: ${fontSizes.mediumSmall};
  font-weight: ${fontWeights.default};
  margin-bottom: 8px;
`;

export default AutocompleteTextarea;
