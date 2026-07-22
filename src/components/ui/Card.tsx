import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { ui } from "../../constants/ui";

interface CardProps {
  children: ReactNode;
  className?: string;
}

const Card = ({ children, className }: CardProps) => {
  return (
    <section
      className={cn(ui.card, className)}
    >
      {children}
    </section>
  );
};

export default Card;
