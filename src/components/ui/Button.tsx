import type { ButtonHTMLAttributes } from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/cn";
import { ui } from "../../constants/ui";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: any | null;
  variant?: "primary" | "secondary" | "icon";
}

const springConfig = { type: "spring", stiffness: 400, damping: 22 } as const;

const Button = ({ loading, variant = "primary", className, disabled, ...props }: Props) => {
  const isDisabled = Boolean(disabled || loading);

  return (
    <motion.button
      whileHover={{ scale: isDisabled ? 1 : 1.008, y: isDisabled ? 0 : -0.5 }}
      whileTap={{ scale: isDisabled ? 1 : 0.98 }}
      transition={springConfig}
      disabled={isDisabled}
      {...(props as any)}
      className={cn(
        variant === "primary" && ui.primaryButton,
        variant === "secondary" && ui.secondaryButton,
        variant === "icon" && ui.iconButton,
        className
      )}
    />
  );
};

export default Button;