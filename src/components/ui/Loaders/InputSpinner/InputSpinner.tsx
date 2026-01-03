import { Spinner } from "../Spinner/Spinner";
import type { SpinnerProps } from "../Spinner/Spinner";

export type InputSpinnerProps = Omit<SpinnerProps, "size"> & {
  size?: "sm" | "md";
};

export const InputSpinner: React.FC<InputSpinnerProps> = ({
  size = "sm",
  ...props
}) => {
  return <Spinner size={size} {...props} />;
};

InputSpinner.displayName = "InputSpinner";