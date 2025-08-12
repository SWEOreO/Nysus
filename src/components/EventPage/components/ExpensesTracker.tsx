import {
  borderRadius,
  Box,
  Button,
  colors,
  devices,
  Flex,
  fonts,
  fontSizes,
  H2,
  InputGroup,
} from "@/styles";
import { expenseFormState } from "@/types";
import { useState } from "react";
import styled from "styled-components";
import { DarkInput, InputLabel as OldLabel } from "../../Input";

const initialState: Omit<expenseFormState, "id"> = {
  lineItem: "",
  isExpense: true,
  expense: undefined,
  toWhom: "",
  date: "",
  notes: "",
};

const InputLabel = styled(OldLabel)`
  color: ${colors.darkGrey700};
  padding-left: 8px;
  margin-top: 8px;
  font-size: ${fontSizes.mediumSmall};
  font-family: ${fonts.default};
`;

interface Props {
  addExpense: (expense: Omit<expenseFormState, "id">) => void;
  expenseToEdit?: expenseFormState;
  onUpdate?: (id: string, expense: Omit<expenseFormState, "id">) => void;
  close?: () => void;
}

export default function ExpensesTracker({
  addExpense,
  expenseToEdit,
  onUpdate,
  close,
}: Props) {
  const [formState, setFormState] = useState<Omit<expenseFormState, "id">>(
    expenseToEdit
      ? {
          lineItem: expenseToEdit.lineItem,
          isExpense: expenseToEdit.isExpense,
          expense: expenseToEdit.expense,
          toWhom: expenseToEdit.toWhom,
          date: expenseToEdit.date,
          notes: expenseToEdit.notes,
        }
      : initialState
  );

  const [errors, setErrors] = useState<{
    lineItem?: string;
    expense?: string;
  }>({});

  const setLineItem = (lineItem: string) =>
    setFormState((prev) => ({ ...prev, lineItem }));
  const toggleExpense = () =>
    setFormState((prev) => ({ ...prev, isExpense: !prev.isExpense }));

  const setExpense = (expense: number | undefined) =>
    setFormState((prev) => ({ ...prev, expense }));

  const setToWhom = (toWhom: string) =>
    setFormState((prev) => ({ ...prev, toWhom }));

  const setDate = (date: string) => setFormState((prev) => ({ ...prev, date }));
  const setNotes = (notes: string) =>
    setFormState((prev) => ({ ...prev, notes }));

  const reset = () => {
    setFormState(initialState);
    close?.();
  };

  const submitExpense = () => {
    // Reset errors
    setErrors({});

    let error = false;
    // Validate required fields
    if (!lineItem.trim()) {
      setErrors((prev) => ({ ...prev, lineItem: "Line item is required" }));
      error = true;
    }

    if (!expense || expense <= 0) {
      setErrors((prev) => ({
        ...prev,
        expense: "Please enter a valid amount greater than 0",
      }));
      error = true;
    }
    if (error) {
      return;
    }

    if (expenseToEdit && onUpdate) {
      onUpdate(expenseToEdit.id, formState);
    } else {
      addExpense(formState);
    }
    reset();
  };

  const { lineItem, isExpense, expense, toWhom, date, notes } = formState;

  return (
    <Container>
      <form
        style={{ width: "100%" }}
        onSubmit={(e) => {
          e.preventDefault();
          submitExpense();
        }}
      >
        <Flex $align="center">
          <H2>Add Expense</H2>
          <Box style={{ marginLeft: "auto" }}>
            <input
              type="checkbox"
              checked={!isExpense}
              onChange={toggleExpense}
              name="refund"
            />
            <label htmlFor="refund" onClick={toggleExpense}>
              Refund?
            </label>
          </Box>
        </Flex>

        <InputGroup>
          <InputLabel htmlFor="line-item">Line Item</InputLabel>
          <DarkInput
            name="line-item"
            value={lineItem}
            onChange={(e) => setLineItem(e.target.value)}
            placeholder="Name"
            required
            error={errors.lineItem}
          />
        </InputGroup>
        <Row>
          <InputGroup>
            <InputLabel htmlFor="expense">Add Expense Amount</InputLabel>
            <DarkInput
              name="expense"
              type="number"
              value={expense}
              inputMode="numeric"
              placeholder="$1000"
              onChange={(e) => setExpense(e.target.value as any)}
              required
              error={errors.expense}
            />
          </InputGroup>
          <InputGroup>
            <InputLabel htmlFor="whom">To Who</InputLabel>
            <DarkInput
              name="who"
              onChange={(e) => setToWhom(e.target.value)}
              value={toWhom}
              placeholder="To Who"
            />
          </InputGroup>
          <InputGroup>
            <InputLabel htmlFor="date">Date</InputLabel>
            <DarkInput
              name="date"
              placeholder="date"
              onChange={(e) => setDate(e.target.value)}
              value={date}
            />
          </InputGroup>
        </Row>
        <Box>
          <InputLabel htmlFor="notes">Add notes</InputLabel>
          <DarkInput
            name="notes"
            onChange={(e) => setNotes(e.target.value)}
            value={notes}
            placeholder="Add notes here"
          />
        </Box>
        <Row style={{ justifyContent: "flex-end", marginTop: 12 }}>
          <Button onClick={submitExpense}>
            {expenseToEdit ? "Update" : "Submit"}
          </Button>
        </Row>
      </form>
    </Container>
  );
}

const Container = styled(Box)`
  background: ${colors.appBlack};

  margin: 12px auto;
  border-radius: ${borderRadius}px;
  padding: 24px;
  width: 100%;
  max-width: 600px;
  box-shadow: rgb(250 250 250 / 4%) 0px 4px 4px;
  border: solid 1px ${colors.darkGrey400};
`;

const Row = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 12px;

  @media ${devices.laptop} {
    flex-direction: row;
    flex-wrap: wrap;
  }
`;

const ErrorText = styled.div`
  color: #ff4d4f;
  font-size: ${fontSizes.small};
  margin-top: 4px;
  padding-left: 8px;
`;
