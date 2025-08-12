import { borderRadius, Box, colors, fontSizes } from "@/styles";
import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";

const Button = styled.button`
  display: block;
  background: none;
  border: none;
  padding: 0;
  user-select: none;
  cursor: pointer;
  outline: none;
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);

  &:active {
    box-shadow: inset 0px 0px 80px 0px rgba(0, 0, 0, 0.25);
  }
`;

const CalculatorWrapper = styled.div`
  background: ${colors.darkGrey};
  display: flex;
  flex-direction: column;
  border-radius: ${borderRadius}px;
  border: solid 4px ${colors.darkGrey400};
  overflow: hidden;
  width: 100%;
  max-width: 320px;

  &:focus {
    outline: none;
    border-color: ${colors.orange};
  }
`;

const Display = styled.div`
  color: white;
  background: ${colors.darkGrey400};
  line-height: 130px;
  font-size: 6em;
  flex: 1;
`;

const AutoScalingTextWrapper = styled.div`
  display: inline-block;
  padding: 0 30px;
  position: absolute;
  right: 0;
  transform-origin: right;
  font-size: ${fontSizes.large};
`;

const Keypad = styled.div`
  height: 400px;
  display: flex;
`;

const InputKeys = styled.div`
  width: 240px;
`;

const FunctionKeys = styled.div`
  display: flex;
  // background: linear-gradient(
  //   to bottom,
  //   rgba(202, 202, 204, 1) 0%,
  //   rgba(196, 194, 204, 1) 100%
  // );
  background: ${colors.darkGrey400};
`;

const DigitKeys = styled.div`
  background: ${colors.darkGrey700};
  display: flex;
  flex-direction: row;
  flex-wrap: wrap-reverse;
`;

const OperatorKeys = styled.div`
  background: ${colors.orange};
`;

const CalcKey = styled(Button)`
  width: 80px;
  height: 80px;
  border-top: 1px solid #0000001f;
  border-right: 1px solid #0000001f;
  text-align: center;
  line-height: 80px;
`;

const FunctionKey = styled(CalcKey)`
  font-size: 2em;
  &.key-multiply {
    line-height: 50px;
  }
`;

const DigitKey = styled(CalcKey)`
  font-size: 2.25em;
  &.key-0 {
    width: 160px;
    text-align: left;
    padding-left: 32px;
  }
  &.key-dot {
    padding-top: 1em;
    font-size: 0.75em;
  }
`;

const OperatorKey = styled(CalcKey)`
  color: white;
  border-right: 0;
  font-size: 3em;
`;

const AutoScalingText: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [scale, setScale] = useState(1);
  const nodeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = nodeRef.current;
    const parentNode = node?.parentNode as HTMLElement;

    if (!node || !parentNode) return;

    const availableWidth = parentNode.offsetWidth;
    const actualWidth = node.offsetWidth;
    const actualScale = availableWidth / actualWidth;

    if (scale === actualScale) return;

    if (actualScale < 1) {
      setScale(actualScale);
    } else if (scale < 1) {
      setScale(1);
    }
  }, [children, scale]);

  return (
    <AutoScalingTextWrapper
      className="auto-scaling-text"
      style={{ transform: `scale(${scale},${scale})` }}
      ref={nodeRef}
    >
      {children}
    </AutoScalingTextWrapper>
  );
};

const CalculatorDisplay: React.FC<{ value: string }> = ({
  value,
  ...props
}) => {
  const language = navigator.language || "en-US";
  let formattedValue = parseFloat(value).toLocaleString(language, {
    useGrouping: true,
    maximumFractionDigits: 6,
  });

  const match = value.match(/\.\d*?(0*)$/);
  if (match) formattedValue += /[1-9]/.test(match[0]) ? match[1] : match[0];

  return (
    <div
      {...props}
      className="calculator-display"
      style={{ width: "100%", minHeight: 60 }}
    >
      <AutoScalingText>{formattedValue}</AutoScalingText>
    </div>
  );
};

// const CalculatorKey: React.FC<{
//   onPress: () => void,
//   className: string,
//   children: React.ReactNode
// }> = ({ onPress, className, ...props }) => {
//   return (
//     <PointTarget onPoint={onPress}>
//       <Button className={`calculator-key ${className}`} {...props} />
//     </PointTarget>
//   );
// };

const CalculatorOperations = {
  "/": (prevValue: number, nextValue: number) => prevValue / nextValue,
  "*": (prevValue: number, nextValue: number) => prevValue * nextValue,
  "+": (prevValue: any, nextValue: any) => prevValue + nextValue,
  "-": (prevValue: number, nextValue: number) => prevValue - nextValue,
  "=": (prevValue: any, nextValue: any) => nextValue,
};

const OperationHistory = styled.div`
  color: ${colors.lightGrey100};
  font-size: 1.5em;
  padding: 0 10px;
  text-align: right;
  min-height: 30px;
`;

const Calculator: React.FC = () => {
  const [state, setState] = useState({
    value: null as number | null,
    displayValue: "0",
    operator: null as string | null,
    waitingForOperand: false,
    operationDisplay: "",
    fullOperation: "",
  });

  const calculatorRef = useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  const clearAll = () => {
    setState({
      value: null,
      displayValue: "0",
      operator: null,
      waitingForOperand: false,
      operationDisplay: "",
      fullOperation: "",
    });
  };

  const clearDisplayValue = () => {
    setState((prevState) => ({
      ...prevState,
      displayValue: "0",
    }));
  };

  const clearLastChar = () => {
    const { displayValue } = state;

    setState((prevState) => ({
      ...prevState,
      displayValue: displayValue.substring(0, displayValue.length - 1) || "0",
    }));
  };

  const toggleSign = () => {
    const { displayValue } = state;
    const newValue = parseFloat(displayValue) * -1;

    setState((prevState) => ({
      ...prevState,
      displayValue: String(newValue),
    }));
  };

  const inputPercent = () => {
    const { displayValue } = state;
    const currentValue = parseFloat(displayValue);

    if (currentValue === 0) return;

    const fixedDigits = displayValue.replace(/^-?\d*\.?/, "");
    const newValue = parseFloat(displayValue) / 100;

    setState((prevState) => ({
      ...prevState,
      displayValue: String(newValue.toFixed(fixedDigits.length + 2)),
    }));
  };

  const inputDot = () => {
    const { displayValue } = state;

    if (!/\./.test(displayValue)) {
      setState((prevState) => ({
        ...prevState,
        displayValue: displayValue + ".",
        waitingForOperand: false,
      }));
    }
  };

  const inputDigit = (digit: number) => {
    const { displayValue, waitingForOperand } = state;

    if (waitingForOperand) {
      setState((prevState) => ({
        ...prevState,
        displayValue: String(digit),
        waitingForOperand: false,
      }));
    } else {
      setState((prevState) => ({
        ...prevState,
        displayValue:
          displayValue === "0" ? String(digit) : displayValue + digit,
      }));
    }
  };

  const performOperation = (nextOperator: string) => {
    const { value, displayValue, operator, fullOperation } = state;
    const inputValue = parseFloat(displayValue);

    if (value == null) {
      setState((prevState) => ({
        ...prevState,
        value: inputValue,
        fullOperation: `${inputValue} ${nextOperator}`,
        operationDisplay: `${inputValue} ${nextOperator}`,
      }));
    } else if (operator) {
      const currentValue = value || 0;
      // @ts-ignore
      const newValue = CalculatorOperations[operator](currentValue, inputValue);

      setState((prevState) => ({
        ...prevState,
        value: newValue,
        displayValue: String(newValue),
        // Show full calculation when equals is pressed, otherwise show new operation
        fullOperation:
          nextOperator === "="
            ? `${fullOperation} ${inputValue} =`
            : `${newValue} ${nextOperator}`,
        operationDisplay:
          nextOperator === "="
            ? `${fullOperation} ${inputValue} =`
            : `${newValue} ${nextOperator}`,
      }));
    }

    setState((prevState) => ({
      ...prevState,
      waitingForOperand: true,
      operator: nextOperator,
    }));
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isFocused) return;

      let { key } = event;

      if (key === "Enter") key = "=";

      if (/\d/.test(key)) {
        event.preventDefault();
        inputDigit(parseInt(key, 10));
      } else if (key in CalculatorOperations) {
        event.preventDefault();
        performOperation(key);
      } else if (key === ".") {
        event.preventDefault();
        inputDot();
      } else if (key === "%") {
        event.preventDefault();
        inputPercent();
      } else if (key === "Backspace") {
        event.preventDefault();
        clearLastChar();
      } else if (key === "Clear") {
        event.preventDefault();

        if (state.displayValue !== "0") {
          clearDisplayValue();
        } else {
          clearAll();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [state, isFocused]);

  const { displayValue } = state;
  const shouldClearDisplay = displayValue !== "0";
  const clearText = shouldClearDisplay ? "C" : "AC";

  return (
    <Box>
      <CalculatorWrapper
        ref={calculatorRef}
        tabIndex={0}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      >
        <OperationHistory>{state.operationDisplay}</OperationHistory>
        <CalculatorDisplay value={displayValue} />

        <Keypad>
          <InputKeys>
            <FunctionKeys>
              <FunctionKey
                className="key-clear"
                onClick={() =>
                  shouldClearDisplay ? clearDisplayValue() : clearAll()
                }
              >
                {clearText}
              </FunctionKey>
              <FunctionKey className="key-sign" onClick={() => toggleSign()}>
                ±
              </FunctionKey>
              <FunctionKey
                className="key-percent"
                onClick={() => inputPercent()}
              >
                %
              </FunctionKey>
            </FunctionKeys>
            <DigitKeys>
              <DigitKey className="key-0" onClick={() => inputDigit(0)}>
                0
              </DigitKey>
              <DigitKey className="key-dot" onClick={() => inputDot()}>
                ●
              </DigitKey>
              <DigitKey className="key-1" onClick={() => inputDigit(1)}>
                1
              </DigitKey>
              <DigitKey className="key-2" onClick={() => inputDigit(2)}>
                2
              </DigitKey>
              <DigitKey className="key-3" onClick={() => inputDigit(3)}>
                3
              </DigitKey>
              <DigitKey className="key-4" onClick={() => inputDigit(4)}>
                4
              </DigitKey>
              <DigitKey className="key-5" onClick={() => inputDigit(5)}>
                5
              </DigitKey>
              <DigitKey className="key-6" onClick={() => inputDigit(6)}>
                6
              </DigitKey>
              <DigitKey className="key-7" onClick={() => inputDigit(7)}>
                7
              </DigitKey>
              <DigitKey className="key-8" onClick={() => inputDigit(8)}>
                8
              </DigitKey>
              <DigitKey className="key-9" onClick={() => inputDigit(9)}>
                9
              </DigitKey>
            </DigitKeys>
          </InputKeys>
          <OperatorKeys>
            <OperatorKey
              className="key-divide"
              onClick={() => performOperation("/")}
            >
              ÷
            </OperatorKey>
            <OperatorKey
              className="key-multiply"
              onClick={() => performOperation("*")}
            >
              ×
            </OperatorKey>
            <OperatorKey
              className="key-subtract"
              onClick={() => performOperation("-")}
            >
              −
            </OperatorKey>
            <OperatorKey
              className="key-add"
              onClick={() => performOperation("+")}
            >
              +
            </OperatorKey>
            <OperatorKey
              className="key-equals"
              onClick={() => performOperation("=")}
            >
              =
            </OperatorKey>
          </OperatorKeys>
        </Keypad>
      </CalculatorWrapper>
    </Box>
  );
};

export default Calculator;
