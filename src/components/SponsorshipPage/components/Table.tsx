import Checkbox from "@/components/Checkbox/Checkbox";
import { Box, colors, Flex, transitionCss } from "@/styles";
import { fontSizes, fontWeights } from "@/styles/fontStyles";
import { isDateWithinLastWeek } from "@/utils";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Flame, MailCheck } from "lucide-react";
import { useCallback, useState } from "react";
import styled, { css } from "styled-components";

const dataPadding = css`
  padding: 8px;
`;

const TableContainer = styled.div`
  width: 100%; // Ensure it takes full available width
  display: block; // Allow block level element to handle overflow
  flex: 1 1 auto;
`;

const StyledTable = styled.table`
  margin-top: 12px;
  /* border-collapse: collapse; */
  width: 100%;

  border: solid 1px #00101608;
  border-radius: 16px;
  box-shadow: rgb(0 0 0 / 12%) 0px 4px 12px;
`;

// Keeping your existing styles for TR, TH, and TD
const TR = styled.tr<{ selected?: boolean }>`
  text-align: center;
  cursor: pointer;
  ${transitionCss}

  &:nth-of-type(even) {
    background: rgb(18 43 82 / 4%);
  }

  user-select: none;

  ${({ selected }) =>
    selected &&
    `
    background: #0081ff2e !important;
  `}
`;

const TH = styled.th`
  font-weight: ${fontWeights.default};
  font-size: ${fontSizes.mediumSmall};
  background: #ffffff0d;
  ${dataPadding}
  position: sticky; // Make headers sticky
  top: 0; // Sticks it to the top
  z-index: 1; // Make sure it stays above table rows
`;

const TD = styled.td`
  ${dataPadding}
  text-align: center;
  font-weight: ${fontWeights.medium};
  font-size: ${fontSizes.mediumSmall};
  max-width: 300px;
  width: max-content;
  vertical-align: middle;
`;

export default function TB({
  columns,
  data,
  rowsChecked,
  replyMap,
  setSelectAllChecked,
  toggleRowChecked,
  setRowsChecked,
  selectedAllChecked,
  onlyUnemailed,
}: {
  columns: any[];
  data: any[];
  rowsChecked: Set<string>;
  replyMap: Record<string, any>;
  selectedAllChecked: boolean;
  setSelectAllChecked: (b: boolean) => void;
  toggleRowChecked: (s: string) => void;
  setRowsChecked: (s: Set<string>) => void;
  onlyUnemailed?: boolean;
}) {
  const [prevSelectedRowIndex, setPrevSelectedRowIndex] = useState<
    number | null
  >(null);

  const [lastSelectedRowId, setLastSelectedRowId] = useState<string | null>(
    null,
  );

  const reactTable = useReactTable({
    data: data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const toggleSelectAll = () => {
    if (rowsChecked.size === 0 || !selectedAllChecked) {
      addAllRows();
      setSelectAllChecked(true);

      return;
    }
    if (selectedAllChecked) {
      removeAllRows();
      setSelectAllChecked(false);
    }
  };

  const addAllRows = useCallback(() => {
    const newSet = new Set<string>();
    reactTable.getRowModel().rows.map((row) => {
      const emailed = row.original.Email in replyMap;
      if (emailed && onlyUnemailed) {
        return;
      }
      newSet.add(row.id);
    });
    setRowsChecked(newSet);
  }, [reactTable, setRowsChecked, onlyUnemailed]);

  const removeAllRows = useCallback(() => {
    const newSet = new Set<string>();
    setRowsChecked(newSet);
  }, [setRowsChecked]);

  const selectRow = useCallback(
    ({
      rowOriginal,
      id,
      shiftKey,
    }: {
      rowOriginal: any;
      id: string;
      shiftKey?: boolean;
    }) => {
      if (rowOriginal.Email in replyMap && onlyUnemailed) return;

      //now we are good to go
      // toggleRowChecked(id);

      if (shiftKey && lastSelectedRowId) {
        // Handle shift key selection
        const rowIds = Object.keys(rowsChecked);
        const lastSelectedIndex = parseInt(lastSelectedRowId);
        const currentIndex = parseInt(id);

        const start = Math.min(lastSelectedIndex, currentIndex);
        const end = Math.max(lastSelectedIndex, currentIndex);

        if (currentIndex < lastSelectedIndex) {
          // deselect all of them that are in between
          const newChecked = new Set([...rowsChecked]);

          for (let i = start; i <= end; i++) {
            newChecked.delete(i + "");
          }
          setRowsChecked(newChecked);
        } else {
          const newChecked = new Set([...rowsChecked]);

          for (let i = start; i <= end; i++) {
            newChecked.add(i + "");
          }
          setRowsChecked(newChecked);
        }
      } else {
        // Handle single row selection
        toggleRowChecked(id);
      }

      setLastSelectedRowId(id);
    },
    [setRowsChecked, rowsChecked, onlyUnemailed, replyMap],
  );

  return (
    <Flex $direction="column">
      <TableContainer>
        <StyledTable>
          <thead>
            {reactTable.getHeaderGroups().map((headerGroup) => (
              <TR key={headerGroup.id}>
                <TH key="check">
                  <Box style={{ margin: "auto", textAlign: "center" }}>
                    <Checkbox
                      onChange={toggleSelectAll}
                      checked={selectedAllChecked}
                    />
                  </Box>
                </TH>
                <TH key="emailStatus"></TH>
                <TH key="replyStatus">Replied</TH>
                {headerGroup.headers.map((header) => (
                  <TH key={header.id} colSpan={header.colSpan}>
                    {header.isPlaceholder ? null : (
                      <div>
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                      </div>
                    )}
                  </TH>
                ))}
              </TR>
            ))}
          </thead>
          <tbody>
            {reactTable.getRowModel().rows.map((row) => {
              const date = new Date(replyMap[row.original.Email]?.replied);
              const isHot = isDateWithinLastWeek(date);
              const emailed = row.original.Email in replyMap;

              return (
                <TR
                  key={row.id}
                  onClick={(e) =>
                    selectRow({
                      rowOriginal: row.original,
                      id: row.id,
                      shiftKey: e.shiftKey,
                    })
                  }
                  selected={rowsChecked.has(row.id)}
                >
                  <TD>
                    <Box style={{ margin: "auto", textAlign: "center" }}>
                      <Checkbox
                        checked={rowsChecked.has(row.id)}
                        onChange={() => toggleRowChecked(row.id)}
                        disabled={emailed && onlyUnemailed}
                      />
                    </Box>
                  </TD>
                  <TD>
                    <Box style={{ margin: "auto", textAlign: "center" }}>
                      {row.original.Email in replyMap && (
                        <MailCheck
                          size={fontSizes.medium}
                          color={colors.electric}
                        />
                      )}
                    </Box>
                  </TD>
                  <TD>
                    <Flex
                      style={{
                        margin: "auto",
                        alignItems: "center",
                        minWidth: isHot ? 120 : "unset",
                      }}
                    >
                      {replyMap[row.original.Email]?.replied && (
                        <>
                          {isHot && (
                            <Flame
                              size={fontSizes.medium}
                              color={colors.orange}
                            />
                          )}
                          {date.toDateString()}
                        </>
                      )}
                    </Flex>
                  </TD>
                  {row.getVisibleCells().map((cell) => (
                    <TD key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TD>
                  ))}
                </TR>
              );
            })}
          </tbody>
        </StyledTable>
      </TableContainer>
    </Flex>
  );
}
