import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { ui } from "../../constants/ui";

interface Props
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: any | null
  variant?: "primary" | "secondary" | "icon";
}

const Button = ({
  loading,
  variant = "primary",
  className,
  ...props
}: Props) => {
  return (
    <button
      {...props}
      className={cn(
        variant === "primary" && ui.primaryButton,
        variant === "secondary" &&
        ui.secondaryButton,
        variant === "icon" && ui.iconButton,
        className
      )}
    />
  );
};

export default Button;