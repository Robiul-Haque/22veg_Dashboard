import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { ui } from "../../constants/ui";

interface Props
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;

  variant?: "default" | "primary";

  size?: "sm" | "md";
}

const IconButton = ({
  children,
  variant = "default",
  size = "md",
  className,
  ...props
}: Props) => {
  return (
    <button
      {...props}
      className={cn(
        variant === "primary"
          ? ui.iconButtonPrimary
          : ui.iconButton,

        size === "sm" && "h-9 w-9",

        size === "md" && "h-10 w-10",

        className
      )}
    >
      {children}
    </button>
  );
};

export default IconButton;