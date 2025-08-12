"use client";

import { Collaboration } from "@tiptap/extension-collaboration";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import React, { useEffect, useState } from "react";
import type * as Y from "yjs";

interface EditorComponentProps {
  document: Y.Doc;
}

const EditorComponent: React.FC<EditorComponentProps> = ({ document }) => {
  const [isMounted, setIsMounted] = useState(false);

  const editor = useEditor(
    {
      extensions: [
        StarterKit.configure({
          history: false,
        }),
        Collaboration.configure({
          document: document,
        }),
      ],
      editorProps: {
        attributes: {
          class:
            "prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none",
        },
      },
      onCreate: ({ editor }) => {
        // Set initial content if the document is empty
        if (editor.isEmpty) {
          editor.commands.setContent("<p>Start typing here...</p>");
        }
      },
      //@ts-ignore
      immediatelyRender: false, // Move this inside the options object
    },
    [isMounted]
  );

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null; // or a loading indicator
  }

  return (
    <div>
      <h1>Editor: </h1>
      <EditorContent editor={editor} />
    </div>
  );
};

export default EditorComponent;
