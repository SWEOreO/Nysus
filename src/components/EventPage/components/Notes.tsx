import { getShareWsToken } from "@/app/shared-notes/[type]/[token]/actions";
import EditorToolbar from "@/components/EventPage/components/EditorToolbar";
import { borderRadius, Button, fontSizes } from "@/styles";
import { colors } from "@/styles/colors";
import { Box, Flex } from "@/styles/shared";
import { P } from "@/styles/text";
import { createClient } from "@/utils/supabase/client";
import Bold from "@tiptap/extension-bold";
import BulletList from "@tiptap/extension-bullet-list";
import Code from "@tiptap/extension-code";
import CodeBlock from "@tiptap/extension-code-block";
import TipTapDocument from "@tiptap/extension-document";
import Heading from "@tiptap/extension-heading";
import History from "@tiptap/extension-history";
import HorizontalRule from "@tiptap/extension-horizontal-rule";
import TipTapImage from "@tiptap/extension-image";
import Italic from "@tiptap/extension-italic";
import ListItem from "@tiptap/extension-list-item";
import OrderedList from "@tiptap/extension-ordered-list";
import Paragraph from "@tiptap/extension-paragraph";
import Strike from "@tiptap/extension-strike";
import TipTapText from "@tiptap/extension-text";
import { EditorContent, useEditor } from "@tiptap/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const WS_URL = process.env.NEXT_PUBLIC_WEBSOCKET_URL!;
const supabase = createClient();

interface Note {
  id: string;
  title: string;
  content?: any;
  created_at: string;
}

interface NotesProps {
  initialNoteId?: string;
  readOnly?: boolean;
  wsTokenType?: "share";
  wsTokenParams?: {
    noteId: string;
    access: string;
  };
  eventPlanId?: string;
}

const editorStyles = `
  .ProseMirror {
    > * + * {
      margin-top: 0.75em;
    }
    
    h1 {
      font-size: 2em;
      font-weight: bold;
    }
    
    h2 {
      font-size: 1.5em;
      font-weight: bold;
    }
    
    h3 {
      font-size: 1.25em;
      font-weight: bold;
    }

    ul {
      padding-left: 1.5em;
      list-style-type: disc;
    }

    ol {
      padding-left: 1.5em;
      list-style-type: decimal;
    }

    li {
      margin: 0.5em 0;
    }

    > *:hover {
      background: rgba(255, 255, 255, 0.03);
    }
  }

  img {
    max-width: 100%;
    height: auto;
    margin: 1rem 0;
    border-radius: 0.5rem;
    cursor: grab;
    transition: filter 0.2s ease;
  }
  
  img:active {
    cursor: grabbing;
  }
  
  img.ProseMirror-selectednode {
    outline: 2px solid #68cef8;
  }
`;

export default function Notes({
  initialNoteId,
  readOnly,
  wsTokenType,
  wsTokenParams,
  eventPlanId,
}: NotesProps = {}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<
    "connecting" | "connected" | "disconnected"
  >("connecting");

  const [title, setTitle] = useState<string>("Loading...");
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(
    searchParams.get("note")
  );
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const [shareLinks, setShareLinks] = useState<{
    view?: string;
    edit?: string;
  }>({});

  const handleSelectNote = (noteId: string) => {
    setSelectedNoteId(noteId);
    const newSearchParams = new URLSearchParams(searchParams.toString());
    newSearchParams.set("note", noteId);
    router.replace(`${pathname}?${newSearchParams.toString()}`);
  };

  const editor = useEditor({
    extensions: [
      TipTapDocument,
      Paragraph,
      TipTapText,
      Bold,
      Italic,
      Strike,
      BulletList.configure({
        keepMarks: true,
        keepAttributes: false,
      }),
      OrderedList.configure({
        keepMarks: true,
        keepAttributes: false,
      }),
      ListItem.configure({
        HTMLAttributes: {
          class: "list-item",
        },
      }),
      Heading.configure({
        levels: [1, 2, 3],
      }),
      Code,
      CodeBlock,
      HorizontalRule,
      History,
      TipTapImage.configure({
        HTMLAttributes: {
          class: "rounded-md max-w-full",
          draggable: true,
        },
      }),
    ],
    editable: !readOnly,
    editorProps: {
      attributes: {
        class: "prose focus:outline-none max-w-none prose-invert",
      },
      handleDOMEvents: {
        dragend: (view, event) => {
          const content = view.state.toJSON();
          if (socket?.readyState === WebSocket.OPEN) {
            socket.send(
              JSON.stringify({
                type: "content_update",
                noteId: selectedNoteId,
                content,
              })
            );
          }
          return false;
        },
      },
    },
    onUpdate: ({ editor }) => {
      if (!selectedNoteId || !socket || socket.readyState !== WebSocket.OPEN)
        return;

      socket.send(
        JSON.stringify({
          type: "content_update",
          noteId: selectedNoteId,
          content: editor.getJSON(),
        })
      );
    },
  });

  useEffect(() => {
    if (editor && !selectedNoteId) {
      editor.commands.setContent("");
    }
  }, [selectedNoteId, editor]);

  useEffect(() => {
    if (!selectedNoteId || !editor) return;

    let reconnectTimeout: NodeJS.Timeout;
    let isCurrentConnection = true;

    const connect = async () => {
      try {
        let token;
        if (wsTokenType === "share" && wsTokenParams) {
          token = await getShareWsToken(
            wsTokenParams.noteId,
            wsTokenParams.access as "view" | "edit"
          );
        } else {
          const res = await fetch("/api/ws-auth");
          if (!res.ok) throw new Error("Failed to get WebSocket token");
          const data = await res.json();
          token = data.token;
        }

        const ws = new WebSocket(`${WS_URL}?token=${token}`);

        ws.onopen = () => {
          if (!isCurrentConnection) {
            ws.close();
            return;
          }
          setConnectionStatus("connected");
          ws.send(
            JSON.stringify({
              type: "join",
              noteId: selectedNoteId,
            })
          );
        };

        ws.onmessage = (event) => {
          if (!isCurrentConnection) return;

          try {
            const message = JSON.parse(event.data);

            switch (message.type) {
              case "content_update":
                if (message.noteId === selectedNoteId) {
                  const currentContent = editor.getJSON();
                  if (
                    JSON.stringify(currentContent) !==
                    JSON.stringify(message.content)
                  ) {
                    editor.commands.setContent(message.content, false);
                  }
                }
                break;

              case "title_update":
                if (message.noteId === selectedNoteId) {
                  setTitle(message.title);
                }
                break;
            }
          } catch (error) {
            console.error("Error processing message:", error);
          }
        };

        ws.onclose = () => {
          if (!isCurrentConnection) return;
          setConnectionStatus("disconnected");
          reconnectTimeout = setTimeout(connect, 2000);
        };

        setSocket(ws);
      } catch (error) {
        if (!isCurrentConnection) return;
        console.error("WebSocket connection error:", error);
        setConnectionStatus("disconnected");
        reconnectTimeout = setTimeout(connect, 2000);
      }
    };

    connect();

    return () => {
      isCurrentConnection = false;
      if (socket) {
        socket.close();
      }
      clearTimeout(reconnectTimeout);
    };
  }, [selectedNoteId, editor, wsTokenType, wsTokenParams]);

  useEffect(() => {
    const fetchNotes = async () => {
      const { data } = (await supabase
        .from("event_plan_notes")
        .select("id, title, created_at")
        .eq('event_plan_id', eventPlanId)
        .order("created_at", { ascending: false })) as {
        data: Omit<Note, "content">[];
      };

      if (data) {
        setNotes(data);
      }
    };

    fetchNotes();

    const channel = supabase
      .channel("notes-changes")
      .on(
        "postgres_changes",
        { 
          event: "*", 
          schema: "public", 
          table: "event_plan_notes",
          filter: `event_plan_id=eq.${eventPlanId}`
        },
        () => {
          fetchNotes();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [eventPlanId]);

  const updateTitle = (newTitle: string) => {
    setTitle(newTitle);
    if (socket?.readyState === WebSocket.OPEN) {
      socket.send(
        JSON.stringify({
          type: "title_update",
          noteId: selectedNoteId,
          title: newTitle,
        })
      );
    }
  };

  const createNewNote = async () => {
    console.log('Creating new note with event plan ID:', eventPlanId);  // Debug log
    
    if (!eventPlanId) {
      console.warn('No eventPlanId provided when creating new note');  // Warning if missing
    }

    const { data: note, error } = await supabase  // Add error handling
      .from("event_plan_notes")
      .insert([
        {
          title: "Untitled Note",
          content: {
            type: "doc",
            content: [{ type: "paragraph" }],
          },
          event_plan_id: eventPlanId,
        },
      ])
      .select()
      .single();

    if (error) {
      console.error('Error creating note:', error);  // Log any errors
      return;
    }

    if (note) {
      setSelectedNoteId(note.id);
    }
  };

  const deleteNote = async (id: string) => {
    try {
      const { error } = await supabase
        .from("event_plan_notes")
        .delete()
        .eq("id", id);

      if (error) throw error;

      setNotes((prev) => prev.filter((note) => note.id !== id));

      if (selectedNoteId === id) {
        const remainingNotes = notes.filter((note) => note.id !== id);
        setSelectedNoteId(remainingNotes[0]?.id || null);
        editor?.commands.setContent("");
      }

      setPendingDeleteId(null);
    } catch (error) {
      console.error("Error deleting note:", error);
    }
  };

  const generateShareLink = async (type: "view" | "edit") => {
    if (!selectedNoteId) return;

    try {
      // First check if a link already exists
      const { data: existingNote } = (await supabase
        .from("event_plan_notes")
        .select(`${type}_link`)
        .eq("id", selectedNoteId)
        .single()) as {
        data: { view_link?: string; edit_link?: string } | null;
      };

      let token = existingNote?.[type === "view" ? "view_link" : "edit_link"];

      // Only generate new token if one doesn't exist
      if (!token) {
        token = crypto.randomUUID();

        const { error } = await supabase
          .from("event_plan_notes")
          .update({ [`${type}_link`]: token })
          .eq("id", selectedNoteId);

        if (error) throw error;
      }

      // Copy link to clipboard
      const baseUrl = window.location.origin;
      const shareUrl = `${baseUrl}/shared-notes/${type}/${token}`;
      await navigator.clipboard.writeText(shareUrl);

      // Update local state
      setShareLinks((prev) => ({
        ...prev,
        [type]: token,
      }));

      alert(
        `${
          type.charAt(0).toUpperCase() + type.slice(1)
        } link copied to clipboard!`
      );
    } catch (error) {
      console.error("Error with share link:", error);
    }
  };

  useEffect(() => {
    if (!selectedNoteId) return;

    const fetchShareLinks = async () => {
      const { data } = await supabase
        .from("event_plan_notes")
        .select("view_link, edit_link")
        .eq("id", selectedNoteId)
        .single();

      if (data) {
        setShareLinks({
          view: data.view_link,
          edit: data.edit_link,
        });
      }
    };

    fetchShareLinks();
  }, [selectedNoteId]);

  useEffect(() => {
    if (initialNoteId) {
      setSelectedNoteId(initialNoteId);
    }
  }, [initialNoteId]);

  if (!editor) return null;

  const handleExportPDF = () => {
    const apiCall = async () => {
      const content = editor.getJSON();
      console.log(content);
      const res = await fetch("/api/pdf/gen", {
        method: "POST",
        body: JSON.stringify(content),
      });

      if (!res.ok) {
        throw new Error("PDF generation failed");
      }

      // Create a blob from the PDF stream
      const blob = await res.blob();

      // Create a URL for the blob
      const url = window.URL.createObjectURL(blob);

      // Create a temporary link element
      const link = document.createElement("a");
      link.href = url;
      link.download = `${title ?? "generated"}.pdf`;

      // Trigger the download
      document.body.appendChild(link);
      link.click();

      // Clean up
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    };
    apiCall();
    // generatePDF(content);
  };

  if (initialNoteId) {
    return (
      <div className="flex-1 p-4 bg-opacity-10 bg-white rounded-12">
        <div className="flex items-center gap-2 mb-4">
          <input
            type="text"
            value={title}
            onChange={(e) => updateTitle(e.target.value)}
            className="text-2xl font-bold bg-transparent border-none focus:outline-none text-white"
            readOnly={readOnly}
          />

          <div className="ml-auto flex gap-2">
            {!wsTokenType && ( // Only show share buttons for regular access
              <>
                <Button
                  $dark
                  onClick={() => generateShareLink("view")}
                  title={
                    shareLinks.view ? "Copy view link" : "Generate view link"
                  }
                >
                  Share View Link
                </Button>
                <Button
                  $dark
                  onClick={() => generateShareLink("edit")}
                  title={
                    shareLinks.edit ? "Copy edit link" : "Generate edit link"
                  }
                >
                  Share Edit Link
                </Button>
              </>
            )}

            <button
              onClick={handleExportPDF}
              //TODO: handle this a lot better , like holding state, maybe even an overlay that says hey..... we doing this rn
            >
              download to pdf
            </button>
            <div
              className={`w-2 h-2 rounded-full ${
                connectionStatus === "connected"
                  ? "bg-green-500"
                  : connectionStatus === "connecting"
                  ? "bg-yellow-500"
                  : "bg-red-500"
              }`}
            />
          </div>
        </div>

        <style>{editorStyles}</style>

        <EditorToolbar editor={editor} />

        <div
          className="flex-1 w-full cursor-text min-h-full"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              editor?.commands.focus("end");
            }
          }}
        >
          <EditorContent editor={editor} />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full overflow-x-hidden">
      {/* Notes Sidebar */}
      <Box
        style={{
          flex: "0 0 260px",
          padding: "4px",
          height: "100%",
          overflowY: "auto",
          overflowX: "hidden",
          isolation: "isolate",
        }}
      >
        <Box
          style={{
            position: "sticky",
            flex: "0 1 auto",
            minWidth: 120,
            borderRadius: 12,
            padding: 12,
            paddingTop: 0,
          }}
        >
          <Flex $align="center" $justify="space-between">
            <Button
              $dark
              onClick={createNewNote}
              style={{ marginLeft: "auto" }}
            >
              + New Note
            </Button>
          </Flex>
          <Box style={{ marginTop: 12 }} />

          <P style={{ color: colors.lightGrey700 }}>
            All Notes ● {notes.length}
          </P>
          <Box style={{ marginTop: 12 }} />

          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {notes.map((note) => (
              <div
                key={note.id}
                onClick={() => handleSelectNote(note.id)}
                style={{
                  padding: "8px 12px",
                  cursor: "pointer",
                  background:
                    selectedNoteId === note.id
                      ? "rgba(255,255,255,0.1)"
                      : "transparent",
                  borderRadius: "8px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  transition: "background 0.2s ease",
                }}
              >
                <P
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  {note.title}
                </P>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setPendingDeleteId(note.id);
                  }}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: colors.lightGrey800,
                    cursor: "pointer",
                    padding: "4px",
                    fontSize: "16px",
                    opacity: 0.7,
                    transition: "opacity 0.2s ease",
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </Box>
      </Box>

      {/* Main Editor Area */}
      {selectedNoteId ? (
        <div
          className="flex-1 p-4 bg-opacity-10 bg-white rounded-12"
          style={{
            height: "100%",
            overflowX: "hidden",
            isolation: "isolate",
            background: colors.offBlack,
            borderRadius: borderRadius,
            padding: 42,
          }}
        >
          <div className="flex items-center gap-2 mb-4">
            <input
              type="text"
              value={title}
              onChange={(e) => updateTitle(e.target.value)}
              className="text-2xl font-bold bg-transparent border-none focus:outline-none text-white"
              style={{ fontSize: fontSizes.large }}
            />

            <div className="ml-auto flex gap-2">
              <Button
                $dark
                onClick={() => generateShareLink("view")}
                title={
                  shareLinks.view ? "Copy view link" : "Generate view link"
                }
              >
                Share View Link
              </Button>
              <Button
                $dark
                onClick={() => generateShareLink("edit")}
                title={
                  shareLinks.edit ? "Copy edit link" : "Generate edit link"
                }
              >
                Share Edit Link
              </Button>
              <button onClick={handleExportPDF}>download to pdf</button>

              <Box
                style={{
                  borderRadius: "50%",
                  width: 16,
                  height: 16,
                  border: "2px solid rgb(255 255 255 / 40%)",
                  flex: "1 0 auto",
                  backgroundColor:
                    connectionStatus === "connected"
                      ? colors.green
                      : connectionStatus === "connecting"
                      ? colors.yellow
                      : colors.red,
                }}
              />
            </div>
          </div>

          <style>{editorStyles}</style>

          <EditorToolbar editor={editor} />

          <div
            className="flex-1 w-full cursor-text min-h-full"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                editor?.commands.focus("end");
              }
            }}
          >
            <EditorContent editor={editor} />
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-400">Select a note to start editing</p>
        </div>
      )}

      {pendingDeleteId && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
          onClick={() => setPendingDeleteId(null)}
        >
          <div
            style={{
              background: colors.darkGrey200,
              padding: "24px",
              borderRadius: "12px",
              maxWidth: "400px",
              width: "90%",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ marginBottom: "16px" }}>Delete Note?</h2>
            <p style={{ marginBottom: "24px", color: colors.lightGrey700 }}>
              This action cannot be undone.
            </p>
            <Flex style={{ gap: "12px" }}>
              <Button
                onClick={() => deleteNote(pendingDeleteId)}
                style={{ background: colors.red }}
              >
                Delete
              </Button>
              <Button $dark onClick={() => setPendingDeleteId(null)}>
                Cancel
              </Button>
            </Flex>
          </div>
        </div>
      )}
    </div>
  );
}
