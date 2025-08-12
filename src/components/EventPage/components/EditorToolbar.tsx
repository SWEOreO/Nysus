import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { createClient } from "@/utils/supabase/client";
import { Editor } from "@tiptap/react";
import {
  Bold,
  Code,
  Heading1,
  Heading2,
  Heading3,
  Image as ImageIcon,
  Italic,
  List,
  ListOrdered,
  Loader2,
  MinusSquare,
  Strikethrough,
} from "lucide-react";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

interface EditorToolbarProps {
  editor: Editor | null;
  onImageUpload?: () => void;
}

const supabase = createClient();

const EditorToolbar = ({ editor, onImageUpload }: EditorToolbarProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  if (!editor) return null;

  const tools = [
    {
      icon: <Bold size={18} />,
      title: "Bold",
      action: () => editor.chain().focus().toggleBold().run(),
      isActive: () => editor.isActive("bold"),
      hotkey: "⌘+B",
    },
    {
      icon: <Italic size={18} />,
      title: "Italic",
      action: () => editor.chain().focus().toggleItalic().run(),
      isActive: () => editor.isActive("italic"),
      hotkey: "⌘+I",
    },
    {
      icon: <Strikethrough size={18} />,
      title: "Strike",
      action: () => editor.chain().focus().toggleStrike().run(),
      isActive: () => editor.isActive("strike"),
      hotkey: "⌘+Shift+X",
    },
    {
      icon: <Code size={18} />,
      title: "Code",
      action: () => editor.chain().focus().toggleCode().run(),
      isActive: () => editor.isActive("code"),
      hotkey: "⌘+E",
    },
    {
      icon: <List size={18} />,
      title: "Bullet List",
      action: () => editor.chain().focus().toggleBulletList().run(),
      isActive: () => editor.isActive("bulletList"),
      hotkey: "⌘+Shift+8",
    },
    {
      icon: <ListOrdered size={18} />,
      title: "Numbered List",
      action: () => editor.chain().focus().toggleOrderedList().run(),
      isActive: () => editor.isActive("orderedList"),
      hotkey: "⌘+Shift+7",
    },
    {
      icon: <Heading1 size={18} />,
      title: "Heading 1",
      action: () => editor.chain().focus().toggleHeading({ level: 1 }).run(),
      isActive: () => editor.isActive("heading", { level: 1 }),
      hotkey: "⌘+Alt+1",
    },
    {
      icon: <Heading2 size={18} />,
      title: "Heading 2",
      action: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
      isActive: () => editor.isActive("heading", { level: 2 }),
      hotkey: "⌘+Alt+2",
    },
    {
      icon: <Heading3 size={18} />,
      title: "Heading 3",
      action: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
      isActive: () => editor.isActive("heading", { level: 3 }),
      hotkey: "⌘+Alt+3",
    },
    {
      icon: <MinusSquare size={18} />,
      title: "Horizontal Rule",
      action: () => editor.chain().focus().setHorizontalRule().run(),
      hotkey: "⌘+Shift+Minus",
    },
    {
      icon: <ImageIcon size={18} />,
      title: "Image",
      action: () => {},
      isActive: () => editor.isActive("image"),
      hotkey: "⌘+Shift+I",
      customButton: (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <ImageIcon size={18} />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Image</DialogTitle>
            </DialogHeader>
            <form
              onSubmit={async (e) => {
                e.preventDefault();

                if (selectedFile) {
                  setIsUploading(true);
                  setError(null);

                  try {
                    const fileExt = selectedFile.name.split(".").pop();
                    const fileName = `${uuidv4()}.${fileExt}`;
                    const filePath = `notes/${fileName}`;

                    const { error: uploadError } = await supabase.storage
                      .from("note-images")
                      .upload(filePath, selectedFile);

                    if (uploadError) throw uploadError;

                    const { data: signedUrlData } = await supabase.storage
                      .from("note-images")
                      .createSignedUrl(filePath, 60 * 60 * 24 * 365);

                    if (!signedUrlData?.signedUrl)
                      throw new Error("Failed to create signed URL");

                    editor
                      .chain()
                      .focus()
                      .setImage({ src: signedUrlData.signedUrl })
                      .run();

                    onImageUpload?.();

                    // Reset state and close dialog
                    setSelectedFile(null);
                    setOpen(false);
                  } catch (error) {
                    console.error("Error uploading image:", error);
                    setError(
                      error instanceof Error
                        ? error.message
                        : "Failed to upload image"
                    );
                  } finally {
                    setIsUploading(false);
                  }
                }
              }}
            >
              <div className="grid gap-4 py-4">
                {error && (
                  <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}
                <div className="grid gap-2">
                  <Input
                    name="file"
                    type="file"
                    accept="image/*"
                    required
                    disabled={isUploading}
                    onChange={(e) =>
                      setSelectedFile(e.target.files?.[0] || null)
                    }
                  />
                  {selectedFile && (
                    <p className="text-sm text-muted-foreground">
                      Selected: {selectedFile.name}
                    </p>
                  )}
                </div>
                <Button type="submit" disabled={isUploading || !selectedFile}>
                  {isUploading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    "Upload Image"
                  )}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      ),
    },
  ];

  return (
    <TooltipProvider>
      <div className="border-b border-border mb-4 p-1 flex flex-wrap gap-1">
        {tools.map((tool, index) => (
          <Tooltip key={index}>
            <TooltipTrigger asChild>
              {tool.customButton || (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={tool.action}
                  className={`h-8 w-8 p-0 ${
                    tool.isActive?.() ? "bg-accent text-accent-foreground" : ""
                  }`}
                >
                  {tool.icon}
                </Button>
              )}
            </TooltipTrigger>
            <TooltipContent>
              <p>
                {tool.title}{" "}
                {tool.hotkey && (
                  <span className="text-muted-foreground ml-2">
                    {tool.hotkey}
                  </span>
                )}
              </p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
};

export default EditorToolbar;
