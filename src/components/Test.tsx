// import { AnimatePresence, motion } from "framer-motion";
// import { debounce } from "lodash";
// import React, {
//   FocusEvent,
//   MouseEvent,
//   useCallback,
//   useEffect,
//   useRef,
//   useState,
// } from "react";
// import { create } from "zustand";

// // ------------------- Store -------------------
// interface CanvasState {
//   content: string;
//   contentHistory: string[];
//   contentFuture: string[];

//   setContent: (html: string, pushHistory?: boolean) => void;
//   undo: () => void;
//   redo: () => void;
//   clearContent: () => void;

//   // Additional placeholders for collaboration
//   syncCollaborativeChanges?: (changes: any) => void;
// }

// const useCanvasStore = create<CanvasState>((set, get) => ({
//   content: "",
//   contentHistory: [],
//   contentFuture: [],

//   setContent: (html, pushHistory = true) => {
//     const { content, contentHistory } = get();

//     if (pushHistory) {
//       set({
//         contentHistory: [...contentHistory, content],
//         contentFuture: [],
//       });
//     }
//     set({ content: html });
//   },

//   undo: () => {
//     const { content, contentHistory, contentFuture } = get();
//     if (contentHistory.length === 0) return;
//     const previous = contentHistory[contentHistory.length - 1];

//     set({
//       content: previous,
//       contentHistory: contentHistory.slice(0, -1),
//       contentFuture: [content, ...contentFuture],
//     });
//   },

//   redo: () => {
//     const { content, contentHistory, contentFuture } = get();
//     if (contentFuture.length === 0) return;
//     const next = contentFuture[0];

//     set({
//       content: next,
//       contentHistory: [...contentHistory, content],
//       contentFuture: contentFuture.slice(1),
//     });
//   },

//   clearContent: () => {
//     set({ content: "", contentHistory: [], contentFuture: [] });
//   },
// }));

// // ------------------- Types -------------------
// interface MenuPosition {
//   x: number;
//   y: number;
// }

// interface ActiveStyles {
//   bold: boolean;
//   italic: boolean;
//   underline: boolean;
//   strike: boolean;
//   block: string; // e.g. 'p', 'h1', 'blockquote', etc.
// }

// // ------------- Example: Save to server placeholder -------------
// async function saveToServer(html: string) {
//   // Replace with your real API call
//   console.log("Mock saving HTML to server:", html);
// }

// // ------------- Components -------------
// // A floating highlight menu for text selection
// function HighlightMenu({
//   position,
//   closeMenu,
//   // Active styling states
//   activeStyles,
//   // Toggling actions
//   applyHeading,
//   applyBold,
//   applyItalic,
//   applyStrike,
//   applyUnderline,
//   applyColor,
//   colorInputRef,
//   applyBlockquote,
//   applyPre,
//   applyUl,
//   applyOl,
// }: {
//   position: MenuPosition;
//   closeMenu: () => void;
//   activeStyles: ActiveStyles;
//   applyHeading: (level: number) => void;
//   applyBold: () => void;
//   applyItalic: () => void;
//   applyStrike: () => void;
//   applyUnderline: () => void;
//   applyColor: () => void;
//   colorInputRef: React.RefObject<HTMLInputElement>;
//   applyBlockquote: () => void;
//   applyPre: () => void;
//   applyUl: () => void;
//   applyOl: () => void;
// }) {
//   const highlightMenuRef = useRef<HTMLDivElement>(null);

//   // Close if we click outside
//   useEffect(() => {
//     function handleClickOutside(e: MouseEvent) {
//       if (
//         highlightMenuRef.current &&
//         !highlightMenuRef.current.contains(e.target as Node)
//       ) {
//         closeMenu();
//       }
//     }
//     //@ts-ignore
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       //@ts-ignore
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, [closeMenu]);

//   // Utility for toggled button style
//   function btnClass(isActive: boolean, extra?: string) {
//     return (
//       "px-2 py-1 text-sm rounded " +
//       (isActive ? "bg-gray-200 font-semibold " : "hover:bg-gray-100 ") +
//       (extra || "")
//     );
//   }

//   // Attempt to figure out if the user is in, say, heading 1 or blockquote
//   // we store that in `activeStyles.block`.
//   const isBlockquote = activeStyles.block === "blockquote";
//   const isCodeblock = activeStyles.block === "pre";
//   const isH1 = activeStyles.block === "h1";
//   const isH2 = activeStyles.block === "h2";
//   const isH3 = activeStyles.block === "h3";

//   return (
//     <motion.div
//       ref={highlightMenuRef}
//       initial={{ opacity: 0, scale: 0.95 }}
//       animate={{ opacity: 1, scale: 1 }}
//       exit={{ opacity: 0, scale: 0.95 }}
//       transition={{ duration: 0.15 }}
//       className="fixed z-50 bg-white border border-gray-200 shadow-xl p-2 rounded-md flex flex-wrap gap-2"
//       style={{ top: position.y, left: position.x }}
//     >
//       {/* Headings */}
//       <button onClick={() => applyHeading(1)} className={btnClass(isH1)}>
//         H1
//       </button>
//       <button onClick={() => applyHeading(2)} className={btnClass(isH2)}>
//         H2
//       </button>
//       <button onClick={() => applyHeading(3)} className={btnClass(isH3)}>
//         H3
//       </button>

//       {/* Inline styles */}
//       <button
//         onClick={applyBold}
//         className={btnClass(activeStyles.bold, "font-bold")}
//       >
//         B
//       </button>
//       <button
//         onClick={applyItalic}
//         className={btnClass(activeStyles.italic, "italic")}
//       >
//         I
//       </button>
//       <button
//         onClick={applyStrike}
//         className={btnClass(activeStyles.strike, "line-through")}
//       >
//         S
//       </button>
//       <button
//         onClick={applyUnderline}
//         className={btnClass(activeStyles.underline, "underline")}
//       >
//         U
//       </button>
//       <button
//         onClick={applyColor}
//         className="px-2 py-1 text-sm hover:bg-gray-100 rounded"
//       >
//         Color
//       </button>

//       {/* BLOCK STYLES */}
//       <button onClick={applyBlockquote} className={btnClass(isBlockquote)}>
//         Quote
//       </button>
//       <button onClick={applyPre} className={btnClass(isCodeblock)}>
//         Code
//       </button>
//       <button onClick={applyUl} className={btnClass(false)}>
//         UL
//       </button>
//       <button onClick={applyOl} className={btnClass(false)}>
//         OL
//       </button>

//       {/* Hidden color input */}
//       <input type="color" ref={colorInputRef} style={{ display: "none" }} />
//     </motion.div>
//   );
// }

// // Context menu for insertion / copy / paste / local image uploads
// function ContextMenu({
//   position,
//   selectedText,
//   closeMenu,
//   insertImageFromUrl,
//   insertLocalImage,
//   insertLink,
//   removeLink,
//   insertTable,
//   handleCopy,
//   handleCut,
//   handlePaste,
//   handleSearch,
// }: {
//   position: MenuPosition;
//   selectedText: string;
//   closeMenu: () => void;
//   insertImageFromUrl: () => void;
//   insertLocalImage: () => void;
//   insertLink: () => void;
//   removeLink: () => void;
//   insertTable: () => void;
//   handleCopy: () => void;
//   handleCut: () => void;
//   handlePaste: () => void;
//   handleSearch: () => void;
// }) {
//   const contextMenuRef = useRef<HTMLDivElement>(null);

//   // Close if we click outside
//   useEffect(() => {
//     function handleClickOutside(e: MouseEvent) {
//       if (
//         contextMenuRef.current &&
//         !contextMenuRef.current.contains(e.target as Node)
//       ) {
//         closeMenu();
//       }
//     }
//     //@ts-ignore
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       //@ts-ignore

//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, [closeMenu]);

//   return (
//     <motion.div
//       ref={contextMenuRef}
//       initial={{ opacity: 0, scale: 0.9 }}
//       animate={{ opacity: 1, scale: 1 }}
//       exit={{ opacity: 0, scale: 0.9 }}
//       transition={{ duration: 0.15 }}
//       className="fixed z-50 bg-white border border-gray-200 shadow-xl p-2 rounded-md"
//       style={{ top: position.y, left: position.x }}
//     >
//       <button
//         onClick={insertImageFromUrl}
//         className="block px-3 py-1 text-left hover:bg-gray-100 w-full"
//       >
//         Insert Image by URL
//       </button>
//       <button
//         onClick={insertLocalImage}
//         className="block px-3 py-1 text-left hover:bg-gray-100 w-full"
//       >
//         Insert Local Image
//       </button>
//       <button
//         onClick={insertLink}
//         className="block px-3 py-1 text-left hover:bg-gray-100 w-full"
//       >
//         Insert Link
//       </button>
//       <button
//         onClick={removeLink}
//         className="block px-3 py-1 text-left hover:bg-gray-100 w-full"
//       >
//         Remove Link
//       </button>
//       <button
//         onClick={insertTable}
//         className="block px-3 py-1 text-left hover:bg-gray-100 w-full"
//       >
//         Insert Table
//       </button>
//       <hr className="my-1" />
//       <button
//         onClick={handleCopy}
//         className="block px-3 py-1 text-left hover:bg-gray-100 w-full"
//       >
//         Copy
//       </button>
//       <button
//         onClick={handleCut}
//         className="block px-3 py-1 text-left hover:bg-gray-100 w-full"
//       >
//         Cut
//       </button>
//       <button
//         onClick={handlePaste}
//         className="block px-3 py-1 text-left hover:bg-gray-100 w-full"
//       >
//         Paste
//       </button>
//       <hr className="my-1" />
//       <button
//         onClick={handleSearch}
//         className="block px-3 py-1 text-left hover:bg-gray-100 w-full"
//         disabled={!selectedText}
//       >
//         Search with Google
//       </button>
//     </motion.div>
//   );
// }

// // ------------- Main Editor -------------
// export default function Canvas() {
//   const { content, setContent, clearContent, undo, redo } = useCanvasStore();

//   const editorRef = useRef<HTMLDivElement>(null);
//   const colorInputRef = useRef<HTMLInputElement>(null);
//   const fileInputRef = useRef<HTMLInputElement>(null);

//   const [isFocused, setIsFocused] = useState(false);

//   // Context Menu + Highlight Menu positions
//   const [contextMenu, setContextMenu] = useState<MenuPosition | null>(null);
//   const [highlightMenu, setHighlightMenu] = useState<MenuPosition | null>(null);

//   // Store the current selection range so we can reselect after formatting
//   const selectionRangeRef = useRef<Range | null>(null);

//   // Track selected text for context menu usage
//   const [selectedText, setSelectedText] = useState("");

//   // Track current active styles
//   const [activeStyles, setActiveStyles] = useState<ActiveStyles>({
//     bold: false,
//     italic: false,
//     underline: false,
//     strike: false,
//     block: "", // e.g. 'p', 'h1', 'blockquote' etc
//   });

//   // ------------------- LocalStorage + Server save -------------------
//   useEffect(() => {
//     // On mount, load from localStorage
//     const savedContent = localStorage.getItem("document-content");
//     if (savedContent) {
//       setContent(savedContent, false);
//     }
//   }, [setContent]);

//   const debouncedLocalSave = useCallback(
//     debounce((html: string) => {
//       // Save in localStorage
//       localStorage.setItem("document-content", html);
//       // Also push to server
//       saveToServer(html);
//     }, 500),
//     [],
//   );

//   // On each change, do a debounced save
//   useEffect(() => {
//     if (content) {
//       debouncedLocalSave(content);
//     }
//   }, [content, debouncedLocalSave]);

//   // Reflect store content into the editor, but avoid resetting cursor
//   // if the user is currently typing (isFocused). Also only update if changed.
//   useEffect(() => {
//     if (editorRef.current && !isFocused) {
//       if (editorRef.current.innerHTML !== content) {
//         editorRef.current.innerHTML = content;
//       }
//     }
//   }, [content, isFocused]);

//   // ------------------- Editor Event Handlers -------------------
//   const handleFocus = () => setIsFocused(true);

//   // On blur, push the *latest* content into history as a checkpoint
//   const handleBlur = (e: FocusEvent<HTMLDivElement>) => {
//     setIsFocused(false);
//     if (editorRef.current) {
//       setContent(editorRef.current.innerHTML, true);
//     }
//   };

//   // On each input, update store content (but don't push to history)
//   const handleInput = () => {
//     if (editorRef.current) {
//       setContent(editorRef.current.innerHTML, false);
//     }
//   };

//   /**
//    * checkActiveStyles => uses document.queryCommandState and queryCommandValue
//    * to see which inline or block formatting is currently active
//    */
//   function checkActiveStyles(): ActiveStyles {
//     // For partial selections, queryCommandState won't be 100% accurate,
//     // but for simpler toggles, it works okay.
//     const bold = document.queryCommandState("bold");
//     const italic = document.queryCommandState("italic");
//     const underline = document.queryCommandState("underline");
//     const strike = document.queryCommandState("strikeThrough");

//     // For the block type, we can read from formatBlock's current value:
//     // Browsers vary in what they return (e.g. <h1>, H1, <p>, etc.)
//     let block = document.queryCommandValue("formatBlock") || "";
//     block = block.replace(/[<>]/g, "").toLowerCase();

//     // sometimes 'blockquote', 'h1', 'p', 'pre', etc.
//     return { bold, italic, underline, strike, block };
//   }

//   // Mouse up => show highlight menu if text is selected
//   const handleMouseUp = () => {
//     const selection = window.getSelection();
//     if (!selection) return;

//     // Check if the user selected some text
//     if (!selection.isCollapsed) {
//       const text = selection.toString().trim();
//       if (text) {
//         // store the current range
//         const range = selection.getRangeAt(0);
//         selectionRangeRef.current = range;

//         // Update local state
//         setSelectedText(text);
//         setActiveStyles(checkActiveStyles());

//         // Show the highlight menu
//         const rect = range.getBoundingClientRect();
//         setHighlightMenu({
//           x: rect.left + window.scrollX,
//           y: rect.top + window.scrollY - 40,
//         });
//         return;
//       }
//     }
//     // If no text is selected, hide highlight menu
//     setSelectedText("");
//     setHighlightMenu(null);
//   };

//   // Right-click => context menu
//   const handleContextMenu = (e: React.MouseEvent<HTMLDivElement>) => {
//     e.preventDefault();
//     const text = window.getSelection()?.toString();
//     setSelectedText(text || "");
//     setContextMenu({ x: e.clientX, y: e.clientY });
//   };

//   // Reselection if needed
//   function restoreSelection() {
//     const selection = window.getSelection();
//     if (selection && selectionRangeRef.current) {
//       selection.removeAllRanges();
//       selection.addRange(selectionRangeRef.current);
//     }
//   }

//   // ------------------- execCommand toggles -------------------
//   function toggleBold() {
//     restoreSelection();
//     document.execCommand("bold");
//     // Re-check new styles
//     setActiveStyles(checkActiveStyles());
//   }
//   function toggleItalic() {
//     restoreSelection();
//     document.execCommand("italic");
//     setActiveStyles(checkActiveStyles());
//   }
//   function toggleUnderline() {
//     restoreSelection();
//     document.execCommand("underline");
//     setActiveStyles(checkActiveStyles());
//   }
//   function toggleStrike() {
//     restoreSelection();
//     document.execCommand("strikeThrough");
//     setActiveStyles(checkActiveStyles());
//   }
//   function toggleHeading(level: number) {
//     restoreSelection();
//     document.execCommand("formatBlock", false, `H${level}`);
//     setActiveStyles(checkActiveStyles());
//   }
//   function toggleColor(color: string) {
//     restoreSelection();
//     document.execCommand("foreColor", false, color);
//     setActiveStyles(checkActiveStyles());
//   }

//   // BLOCK STYLES
//   function toggleBlockquote() {
//     restoreSelection();
//     document.execCommand("formatBlock", false, "BLOCKQUOTE");
//     setActiveStyles(checkActiveStyles());
//   }

//   function togglePre() {
//     restoreSelection();
//     document.execCommand("formatBlock", false, "PRE");
//     setActiveStyles(checkActiveStyles());
//   }

//   function toggleUnorderedList() {
//     restoreSelection();
//     document.execCommand("insertUnorderedList");
//     setActiveStyles(checkActiveStyles());
//   }

//   function toggleOrderedList() {
//     restoreSelection();
//     document.execCommand("insertOrderedList");
//     setActiveStyles(checkActiveStyles());
//   }

//   // Insert node at caret
//   function insertNodeAtCaret(node: Node) {
//     const selection = window.getSelection();
//     if (!selection) return;
//     const range = selection.getRangeAt(0);
//     range.insertNode(node);
//     range.setStartAfter(node);
//     range.setEndAfter(node);

//     selection.removeAllRanges();
//     selection.addRange(range);
//   }

//   // Insert raw HTML at caret
//   function insertHTML(html: string) {
//     const template = document.createElement("template");
//     template.innerHTML = html.trim();
//     const fragment = template.content;
//     insertNodeAtCaret(fragment);
//   }

//   // ------------------- Insert Image from URL -------------------
//   function insertImageFromUrl() {
//     setContent(editorRef.current?.innerHTML || "", true);
//     const url = prompt("Enter image URL:");
//     if (!url) {
//       setContextMenu(null);
//       return;
//     }
//     restoreSelection();
//     const img = document.createElement("img");
//     img.src = url;
//     img.alt = "User-inserted";
//     img.className = "inline-block max-w-[300px] my-2";
//     insertNodeAtCaret(img);
//     setContextMenu(null);
//   }

//   // ------------------- Insert Local Image -------------------
//   function insertLocalImage() {
//     if (fileInputRef.current) {
//       fileInputRef.current.click();
//     }
//   }

//   // Handle the actual file picking
//   async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     setContent(editorRef.current?.innerHTML || "", true);
//     restoreSelection();

//     const reader = new FileReader();
//     reader.onload = () => {
//       const dataURL = reader.result as string;
//       const img = document.createElement("img");
//       img.src = dataURL;
//       img.alt = file.name;
//       img.className = "inline-block max-w-[300px] my-2";
//       insertNodeAtCaret(img);
//     };
//     reader.readAsDataURL(file);

//     e.target.value = "";
//     setContextMenu(null);
//   }

//   // ------------------- Insert Link / Table -------------------
//   function insertLink() {
//     setContent(editorRef.current?.innerHTML || "", true);
//     const url = prompt("Enter link URL:");
//     if (!url) {
//       setContextMenu(null);
//       return;
//     }
//     restoreSelection();
//     if (selectedText) {
//       document.execCommand("createLink", false, url);
//     } else {
//       insertHTML(
//         `<a href="${url}" target="_blank" class="text-blue-600 underline">${url}</a>`,
//       );
//     }
//     setContextMenu(null);
//   }

//   function removeLink() {
//     setContent(editorRef.current?.innerHTML || "", true);
//     restoreSelection();
//     document.execCommand("unlink");
//     setContextMenu(null);
//   }

//   function insertTable() {
//     setContent(editorRef.current?.innerHTML || "", true);
//     const rows = parseInt(prompt("Enter number of rows:") || "0", 10);
//     const cols = parseInt(prompt("Enter number of columns:") || "0", 10);
//     if (!rows || !cols) {
//       setContextMenu(null);
//       return;
//     }

//     restoreSelection();
//     const table = document.createElement("table");
//     table.className = "border border-gray-300 border-collapse w-auto";

//     for (let r = 0; r < rows; r++) {
//       const tr = document.createElement("tr");
//       for (let c = 0; c < cols; c++) {
//         const td = document.createElement("td");
//         td.className = "border border-gray-300 p-2";
//         td.innerHTML = "&nbsp;";
//         tr.appendChild(td);
//       }
//       table.appendChild(tr);
//     }
//     insertNodeAtCaret(table);
//     setContextMenu(null);
//   }

//   // ------------------- Clipboard -------------------
//   function handleCopy() {
//     if (selectedText) {
//       navigator.clipboard.writeText(selectedText);
//     }
//     setContextMenu(null);
//     setHighlightMenu(null);
//   }

//   function handleCut() {
//     setContent(editorRef.current?.innerHTML || "", true);
//     const selection = window.getSelection();
//     if (!selection || selection.isCollapsed) return;

//     navigator.clipboard.writeText(selection.toString());
//     selection.deleteFromDocument();

//     setContextMenu(null);
//     setHighlightMenu(null);
//   }

//   async function handlePaste() {
//     setContent(editorRef.current?.innerHTML || "", true);
//     const text = await navigator.clipboard.readText();
//     if (!text) return;
//     restoreSelection();
//     insertHTML(text);
//     setContextMenu(null);
//     setHighlightMenu(null);
//   }

//   // ------------------- Search -------------------
//   function handleSearch() {
//     if (selectedText) {
//       window.open(
//         `https://www.google.com/search?q=${encodeURIComponent(selectedText)}`,
//         "_blank",
//       );
//     }
//     setContextMenu(null);
//     setHighlightMenu(null);
//   }

//   // ------------------- Toolbar / Buttons -------------------
//   function handleCopyAll() {
//     const plainText = editorRef.current?.innerText || "";
//     navigator.clipboard.writeText(plainText);
//   }

//   function handleUndo() {
//     undo();
//   }

//   function handleRedo() {
//     redo();
//   }

//   function handleClear() {
//     setContent(content, true);
//     clearContent();
//     if (editorRef.current) {
//       editorRef.current.innerHTML = "";
//     }
//   }

//   // ------------------- Keyboard Shortcuts -------------------
//   function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
//     const { ctrlKey, metaKey, key } = e;
//     const isMod = ctrlKey || metaKey;

//     if (!isMod) return;

//     switch (key.toLowerCase()) {
//       case "b":
//         e.preventDefault();
//         toggleBold();
//         break;
//       case "i":
//         e.preventDefault();
//         toggleItalic();
//         break;
//       case "z":
//         e.preventDefault();
//         handleUndo();
//         break;
//       case "y":
//         e.preventDefault();
//         handleRedo();
//         break;
//       default:
//         break;
//     }
//   }

//   // ------------------- Highlight Menu Actions -------------------
//   const applyBold = useCallback(() => {
//     toggleBold();
//   }, []);
//   const applyItalic = useCallback(() => {
//     toggleItalic();
//   }, []);
//   const applyStrike = useCallback(() => {
//     toggleStrike();
//   }, []);
//   const applyUnderline = useCallback(() => {
//     toggleUnderline();
//   }, []);
//   const applyHeading = useCallback((level: number) => {
//     toggleHeading(level);
//   }, []);
//   const applyColor = () => {
//     restoreSelection();
//     if (colorInputRef.current) {
//       colorInputRef.current.click();
//     }
//   };

//   // BLOCK STYLES
//   const applyBlockquote = useCallback(() => {
//     toggleBlockquote();
//   }, []);
//   const applyPre = useCallback(() => {
//     togglePre();
//   }, []);
//   const applyUl = useCallback(() => {
//     toggleUnorderedList();
//   }, []);
//   const applyOl = useCallback(() => {
//     toggleOrderedList();
//   }, []);

//   const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const chosenColor = e.target.value;
//     if (!chosenColor) return;
//     toggleColor(chosenColor);
//   };

//   return (
//     <div className="bg-gradient-to-b from-gray-50 to-gray-100 min-h-screen w-full py-10 px-4">
//       <div className="mx-auto max-w-4xl">
//         {/* Hidden inputs (color and file) */}
//         <input
//           type="color"
//           ref={colorInputRef}
//           style={{ display: "none" }}
//           onChange={handleColorChange}
//         />
//         <input
//           type="file"
//           accept="image/*"
//           ref={fileInputRef}
//           style={{ display: "none" }}
//           onChange={handleFileChange}
//         />

//         {/* Header / Toolbar */}
//         <div className="flex items-center justify-between mb-6 bg-white p-4 rounded-xl shadow-md">
//           <h1 className="text-2xl font-bold">Heavier Editor + Block Styles</h1>
//           <div className="flex gap-2">
//             <button
//               onClick={handleUndo}
//               className="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200 transition"
//             >
//               Undo
//             </button>
//             <button
//               onClick={handleRedo}
//               className="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200 transition"
//             >
//               Redo
//             </button>
//             <button
//               onClick={handleCopyAll}
//               className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
//             >
//               Copy All
//             </button>
//             <button
//               onClick={handleClear}
//               className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
//             >
//               Clear
//             </button>
//           </div>
//         </div>

//         {/* The editing surface */}
//         <div
//           ref={editorRef}
//           style={{ whiteSpace: "pre-wrap" }}
//           className={`relative w-full rounded-2xl border border-gray-300 bg-white shadow-md p-4 min-h-[400px] focus:outline-none ${
//             isFocused ? "ring-4 ring-blue-200" : ""
//           } ${!content ? "placeholder-text" : ""}`}
//           contentEditable
//           onFocus={handleFocus}
//           onBlur={handleBlur}
//           onInput={handleInput}
//           onMouseUp={handleMouseUp}
//           onContextMenu={handleContextMenu}
//           onKeyDown={handleKeyDown}
//           data-placeholder="Start typing here..."
//         />

//         {/* Highlight Menu */}
//         <AnimatePresence>
//           {highlightMenu && (
//             <HighlightMenu
//               position={highlightMenu}
//               closeMenu={() => setHighlightMenu(null)}
//               activeStyles={activeStyles}
//               applyHeading={applyHeading}
//               applyBold={applyBold}
//               applyItalic={applyItalic}
//               applyStrike={applyStrike}
//               applyUnderline={applyUnderline}
//               applyColor={applyColor}
//               colorInputRef={colorInputRef}
//               applyBlockquote={applyBlockquote}
//               applyPre={applyPre}
//               applyUl={applyUl}
//               applyOl={applyOl}
//             />
//           )}
//         </AnimatePresence>

//         {/* Context Menu */}
//         <AnimatePresence>
//           {contextMenu && (
//             <ContextMenu
//               position={contextMenu}
//               selectedText={selectedText}
//               closeMenu={() => setContextMenu(null)}
//               insertImageFromUrl={insertImageFromUrl}
//               insertLocalImage={insertLocalImage}
//               insertLink={insertLink}
//               removeLink={removeLink}
//               insertTable={insertTable}
//               handleCopy={handleCopy}
//               handleCut={handleCut}
//               handlePaste={handlePaste}
//               handleSearch={handleSearch}
//             />
//           )}
//         </AnimatePresence>
//       </div>

//       {/* Example placeholder styling */}
//       <style jsx>{`
//         .placeholder-text[data-placeholder]:empty:before {
//           content: attr(data-placeholder);
//           color: #bbb;
//           pointer-events: none;
//         }
//       `}</style>
//     </div>
//   );
// }
