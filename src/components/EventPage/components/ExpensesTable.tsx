import { borderRadius, Box, colors, transitionCss } from "@/styles";
import { fontSizes, fontWeights } from "@/styles/fontStyles";
import { linkCSS, P } from "@/styles/text";
import { expenseFormState } from "@/types";
import { convertToRGBA, usdFormmatter } from "@/utils";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Dropdown, MenuProps } from "antd";
import { Ellipsis } from "lucide-react";
import styled from "styled-components";

export const columns = [
  {
    header: "Actions",
    accessorKey: "id",
    cell: ({
      row,
      table,
    }: {
      row: { original: expenseFormState };
      table: any;
    }) => {
      const handleDelete = table.options.meta?.handleDelete;
      const handleEdit = table.options.meta?.handleEdit;

      const items: MenuProps["items"] = [
        {
          key: "edit",
          label: <Box onClick={() => handleEdit?.(row.original)}>Edit</Box>,
        },
        {
          key: "delete",
          label: (
            <Box onClick={() => handleDelete?.(row.original.id)}>Delete</Box>
          ),
          danger: true,
        },
      ];

      return (
        <Dropdown menu={{ items }}>
          <Ellipsis
            style={{ color: colors.white, fontSize: 6, width: "100%" }}
          />
        </Dropdown>
      );
    },
  },
  {
    header: "Line Item",
    accessorKey: "lineItem",
  },
  {
    header: "Amount",
    accessorKey: "expense",
    cell: ({ cell }: { cell: any }) => {
      const isExpense = cell.getValue("isExpense");
      const color = isExpense ? colors.white : colors.green;
      const val = usdFormmatter.format(cell.getValue("expense"));

      return (
        <Box style={{ color }}>
          {val !== "NaN" ? val : cell.getValue("expense")}
        </Box>
      );
    },
  },
  {
    header: "Notes",
    accessorKey: "notes",
  },
  {
    header: "To Whom",
    accessorKey: "toWhom",
  },

  {
    header: "Date",
    accessorKey: "date",
  },
];

const TH = styled.th`
  font-weight: ${fontWeights.medium};

  font-size: ${fontSizes.default};
  background: #ffffff0d;
  margin: 2px;
  padding: 8px;
  border-radius: ${borderRadius}px;
`;

const TR = styled.tr`
  text-align: center;
  ${transitionCss}
  border-bottom: solid 1px ${colors.fadedWhite};

  //   &:nth-of-type(even) {
  //     background: ${convertToRGBA(colors.white, 0.05)};
  //   }
  &:hover {
    background: ${convertToRGBA(colors.white, 0.1)};
  }
`;
const TD = styled.td`
  padding: 16px 8px;
  text-align: center;

  font-weight: ${fontWeights.medium};

  font-size: ${fontSizes.default};

  border-bottom: solid 1px #ffffff21;
`;

const StyledTable = styled.table`
  margin-top: 12px;
  /* border-collapse: collapse; */
  width: 100%;
  border: solid 1px #0010160a;
  border-radius: ${borderRadius}px;
  box-shadow: rgb(0 0 0 / 6%) 0px 4px 12px;
`;

export default function ExpensesTable({
  expenses = [],
  onDelete,
  onEdit,
  budgetOnClick,
}: {
  expenses: expenseFormState[];
  onDelete: (id: string) => void;
  onEdit: (expense: expenseFormState) => void;
  budgetOnClick?: () => void;
}) {
  const reactTable = useReactTable({
    columns,
    data: expenses,
    getCoreRowModel: getCoreRowModel(),
    meta: {
      handleDelete: onDelete,
      handleEdit: onEdit,
    },
  });
  return (
    <Box style={{ flex: 1, maxWidth: 800 }}>
      <StyledTable
        style={{
          width: "100%",
          borderCollapse: "separate",
          background: "#0000001f",
        }}
      >
        <thead>
          {reactTable.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TH key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </TH>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {reactTable.getRowModel().rows.map((row) => (
            <TR key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <TD key={cell.id} style={{ paddingLeft: 0, paddingRight: 0 }}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TD>
              ))}
            </TR>
          ))}
        </tbody>
      </StyledTable>
      <AddText onClick={budgetOnClick}>
        <P>+ add new row</P>
      </AddText>
    </Box>
  );
}

const AddText = styled(Box)`
  ${linkCSS}
  text-align: left;
  padding: 12px;
  width: 100%;
  color: ${colors.lightGrey700};
  border-radius: 12px;
  &:hover {
    background: rgb(255 255 255 / 6%);
  }
`;
