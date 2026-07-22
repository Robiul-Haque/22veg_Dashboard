import { cn } from "../../lib/cn";

interface Props {
  children: React.ReactNode;
  variant?: "success" | "warning" | "info";
  className?: string;
}

const Badge = ({
  children,
  variant = "success",
  className,
}: Props) => {
  return (
    <span
      className={cn(
        "inline-flex h-8 min-w-[110px] items-center justify-center rounded-md border px-3 text-xs font-medium transition-colors",

        variant === "success" &&
          "border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]",

        variant === "warning" &&
          "border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]",

        variant === "info" &&
          "border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]",

        className
      )}
    >
      {children}
    </span>
  );
};

export default Badge;