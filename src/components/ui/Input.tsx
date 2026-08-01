import type { InputHTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { ui } from "../../constants/ui";

interface Props
  extends InputHTMLAttributes<HTMLInputElement> { }

const Input = ({
  className,
  ...props
}: Props) => {
  return (
    <input
      {...props}
      className={cn(ui.input, className)}
    />
  );
};

export default Input;