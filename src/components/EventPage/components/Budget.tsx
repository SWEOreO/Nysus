import Loader from "@/components/Loader";
import { toastSettings } from "@/constants";
import {
  borderRadius,
  Box,
  colors,
  devices,
  Flex,
  fontWeights,
  H3,
  transitionCss,
} from "@/styles";
import { EventPreview, expenseFormState, expenseType } from "@/types";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FaFileExport } from "react-icons/fa6";
import { IoDocumentText } from "react-icons/io5";
import { toast } from "react-toastify";
import styled from "styled-components";
import BudgetDisplay from "./BudgetDisplay";
import Calculator from "./Calculator";
import ExpensesTable from "./ExpensesTable";

//TODO: fix this form and the types and events preview. the expense form states are out of wack
interface Props {
  expenses: (expenseType | expenseFormState)[];
  budget: number;
  onDelete: (id: string) => void;
  onEdit: (expense: expenseFormState) => void;
  budgetOnClick?: () => void;
  event?: Omit<EventPreview, "id">;
}

const Row = styled(Flex)`
  direction: column;
  gap: 32px;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: center;

  @media ${devices.tablet} {
    flex-direction: row;
  }
`;

const ExportButton = styled(Box)<{ active?: boolean }>`
  background: ${colors.darkBlue};
  border: solid 1px ${colors.darkGrey400};
  padding: 12px 24px;
  border-radius: ${borderRadius}px;
  cursor: pointer;
  ${transitionCss}
  &:hover {
    background: ${colors.darkGrey400};
    box-shadow: 2px 2px 2px 0px ${colors.transWhite};
  }
  ${({ active }) =>
    active &&
    `
      background: ${colors.darkGrey400};
    `}
`;

const ExportOptions = styled(Box)`
  border: solid 1px ${colors.darkGrey400};
  border-radius: ${borderRadius}px;
  padding: 12px;
  background: ${colors.darkGrey100};
  margin-bottom: 12px;
  ${transitionCss}
  animation: fadeIn 0.1s ease-in-out;
  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;

const ExportOption = styled(Flex)`
  padding: 8px 16px;
  cursor: pointer;
  ${transitionCss}

  &:hover {
    opacity: 0.8;
    background: ${colors.darkGrey};
    border-radius: ${borderRadius}px;
  }
`;

const Budget = ({
  budget,
  expenses,
  onDelete,
  onEdit,
  budgetOnClick,
  event,
}: Props) => {
  // u have the total budget which is budget. Go through expenses, which each has a required field, expense, which is a nunber. depending on if it's a refund (.isExpense === false)  take away or add to teh budget

  const [buttonActive, setButtonActive] = useState(false);
  const [exporting, setExporting] = useState(false);

  const handelButtonClick = () => {
    setButtonActive(!buttonActive);
  };

  const handleExportCSV = useCallback(() => {
    setExporting(true);
    const convertToCSV = (data: expenseFormState[]) => {
      let csv = data
        .map(
          ({ isExpense, lineItem, expense, date, category, notes }) =>
            `${lineItem},${
              isExpense ? "Expense" : "Refund"
            },${expense},${date},${notes}`
        )
        .join("\n");
      csv = `lineItem,type,expense,date,notes\n${csv}`;
      return csv;
    };

    const csv = convertToCSV(expenses);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${event?.title} expenses.csv`);
    document.body.appendChild(link);
    link.click();
    toast.success("Exported CSV", {
      ...toastSettings,
    });
    setExporting(false);
    setButtonActive(false);
  }, []);

  const buttonRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node) &&
        !containerRef.current?.contains(event.target as Node)
      ) {
        setButtonActive(false);
      }
    };

    if (buttonActive) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [buttonActive]);

  const totalSpent = useMemo(
    () =>
      expenses?.reduce((total, expense) => {
        return expense.isExpense ? total + Number(expense.expense) : total;
      }, 0),
    [expenses]
  );

  const balance = useMemo(
    () =>
      expenses?.reduce((total, expense) => {
        return expense.isExpense
          ? total - Number(expense.expense ?? 0)
          : total + Number(expense.expense ?? 0);
      }, budget),
    [expenses]
  );
  const nanTestBalance = useMemo(() => !isNaN(balance), [balance]);
  const nanTestSpent = useMemo(() => !isNaN(totalSpent), [totalSpent]);

  return (
    <Box style={{ flex: 1 }}>
      <Flex $wrap="wrap" $gap="32px" $direction="column">
        <Box style={{ width: "100%", textAlign: "center" }}>
          <H3>Balance</H3>
          <Box
            style={{
              padding: "2px 6px",
              fontSize: 120,
              fontWeight: fontWeights.bold,
              width: "auto",
              color: balance >= 0 ? colors.green : colors.red,
            }}
          >
            {Intl.NumberFormat("GB", {
              style: "currency",
              currency: "USD",
              notation: "standard",
            }).format(balance)}
          </Box>
        </Box>

        <Flex
          $wrap="wrap"
          $gap={12}
          $justify="center"
          $align="flex-start"
          style={{ alignSelf: "flex-start", width: "100%" }}
          $dir="row"
        >
          {nanTestBalance && (
            <BudgetDisplay
              title="Budget"
              budget={budget}
              textStyle={{
                fontSize: 42,
              }}
              formatOptions={{
                style: "currency",
                currency: "USD",
                notation: "standard",
              }}
            />
          )}
          {nanTestSpent && (
            <BudgetDisplay
              title="Total Spent"
              budget={totalSpent}
              textStyle={{
                fontSize: 42,
                color: colors.red,
              }}
              formatOptions={{
                style: "currency",
                currency: "USD",
                notation: "standard",
              }}
            />
          )}
        </Flex>
        <Row>
          <Box style={{}}>
            <ExpensesTable
              expenses={expenses}
              onDelete={onDelete}
              onEdit={onEdit}
              budgetOnClick={budgetOnClick}
            />
          </Box>

          <Calculator />
        </Row>
      </Flex>
      <Box style={{ position: "fixed", bottom: 20, right: 20 }}>
        {buttonActive && (
          <ExportOptions ref={containerRef}>
            <ExportOption $gap={8} onClick={handleExportCSV}>
              <IoDocumentText />
              <span>Export to CSV</span>
            </ExportOption>
          </ExportOptions>
        )}

        <ExportButton
          ref={buttonRef}
          onClick={handelButtonClick}
          active={buttonActive}
        >
          {exporting ? <Loader /> : buttonActive ? "Close" : <FaFileExport />}
        </ExportButton>
      </Box>
    </Box>
  );
};

export default memo(Budget);
