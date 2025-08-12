import { Box, Typography } from "@mui/material";
import React, { useMemo } from "react";
import { useWorkspaceContext } from "../Workspace/WorkspaceContext";
import { FileRow } from "./components/FileRow";

// export const FilePane = () => {
//   const { files } = useWorkspaceContext();

//   // folder/file  -> children
//   // path, contents

//   console.log(files);

//   // break this up into folder structure
//   // each path has a name, folderContents/children or a file

//   // break this up by spilitting the of of  /

//   const getFolders = () => {
//     const folderMap = files.reduce((acc, curr) => {
//       // Split the path into its components
//       const contents = curr.path.split("/");
//       // curr => app/src/App.tsx
//       // coneetnts [app, src, app.tsx]

//       let currentLevel = acc;

//       contents.forEach((folder, index) => {
//         // If the current folder does not exist, create it
//         if (!currentLevel[folder]) {
//           currentLevel[folder] = {};
//         }
//         if (index === contents.length - 1) {
//           let currObj = { ...currentLevel[folder], contents: curr.contents };
//           currentLevel[folder] = currObj;
//         }
//         // Move down the tree to the current folder
//         currentLevel = currentLevel[folder];
//       });

//       return acc;
//     }, {});

//     return folderMap;
//   };
//   console.log(getFolders());

//   // we cqn do this in one go pretty easily instead of having to make it twice

//   // definitly wouldnt have been able to do this tired
//   const sortedRender = useMemo(() => {
//     // if we want a toggle we'd need to statt from here and jsut render this with a component that handes the sort itself
//     const nestedStructure = getFolders();

//     const outputList = [];

//     const sortedLevel = (tList) => {
//       return tList.sort((a, b) => {
//         const folderA = typeof a.node === "object" && !a.node.contents;
//         const folderB = typeof b.node === "object" && !b.node.contents;

//         if (folderA && !folderB) return -1;
//         if (!folderA && folderB) return 1;

//         return a.key.toLowerCase().localeCompare(b.key.toLowerCase());
//       });
//     };

//     // modified DFS
//     const traverseDFS = (currKey, currItem) => {
//       const contents = currItem.contents;
//       let obj: any = {
//         key: currKey,
//       };
//       if (contents) {
//         obj.contents = contents;
//       }
//       outputList.push(
//         <FileRow
//           key={obj.key}
//           file={{ path: obj.key, contents: obj.contents }}
//         />
//       );

//       if (!currItem.contents) {
//         const subKeys = Object.keys(currItem);

//         // Separate folders and files at this level
//         const folders = subKeys
//           .filter((subKey) => !currItem[subKey].contents)
//           .map((subKey) => ({
//             key: `${currKey}/${subKey}`,
//             node: currItem[subKey],
//           }));

//         const files = subKeys
//           .filter((subKey) => currItem[subKey].contents)
//           .map((subKey) => ({
//             key: `${currKey}/${subKey}`,
//             node: currItem[subKey],
//           }));

//         // this is what i was saying... folders first
//         sortedLevel(folders).forEach((subItem) => {
//           traverseDFS(subItem.key, subItem.node);
//         });

//         // then files
//         sortedLevel(files).forEach((subItem) => {
//           traverseDFS(subItem.key, subItem.node);
//         });
//       }
//     };

//     // Start root
//     Object.keys(nestedStructure).forEach((key) => {
//       traverseDFS(key, nestedStructure[key]);
//     });

//     return outputList;
//   }, [files]);

//   // this is extremely close
//   // for the toggles we can make element that just opens and closes and has the items with in it

//   // if you want to go that route, youd need to have a different structure similar to the get folders method where we have to essentially render a tree
//   return (
//     <Box>
//       <Box p={1}>
//         <Typography variant="h6">Files</Typography>
//       </Box>

//       <Box>{sortedRender}</Box>
//     </Box>
//   );
// };
