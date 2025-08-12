import { PropsWithChildren } from "@/types";

type Props = PropsWithChildren &
  JSX.IntrinsicElements["input"] & {
    isChecked: boolean;
    setIsChecked: (status: boolean) => void;
  };

export default function Toggle({
  children,
  isChecked,
  setIsChecked,
  ...rest
}: Props) {
  return (
    <label style={{ width: "auto", cursor: "pointer", display: "flex" }}>
      <input
        type="checkbox"
        checked={isChecked}
        style={{ visibility: "hidden", width: 0, height: 0 }}
        onChange={() => {
          setIsChecked(!isChecked);
        }}
        {...rest}
      />
      <span
        className={`checkbox ${isChecked ? "checkbox--active" : ""}`}
        // This element is purely decorative so
        // we hide it for screen readers
        aria-hidden="true"
      />
      {children}
    </label>
  );
}
