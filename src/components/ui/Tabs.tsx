import { useRef, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { motion } from "framer-motion";
import type { Transition } from "framer-motion";
import { cn } from "../../lib/cn";

export interface TabItem {
  id: string;
  label: string;
}

interface Props {
  tabs: TabItem[] | string[];
  activeTab: string;
  onChange: (id: string) => void;
  /** Modifier classes for the outer pill container (e.g. flex-wrap, alignment). */
  className?: string;
  /** Modifier classes for each pill button. */
  pillClassName?: string;
  /** Accessible name for the tablist region. */
  ariaLabel?: string;
  /** Prefix for the generated tab ids (`${idPrefix}-tab-${tab.id}`). */
  idPrefix?: string;
}

const btnSpring: Transition = { type: "spring", stiffness: 500, damping: 20 };

export default function Tabs({
  tabs,
  activeTab,
  onChange,
  className,
  pillClassName,
  ariaLabel = "Tabs",
  idPrefix = "tabs",
}: Props) {
  if (!tabs || tabs.length === 0) return null;

  const items: TabItem[] = tabs.map((tab) =>
    typeof tab === "string" ? { id: tab, label: tab } : tab
  );

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (
    e: ReactKeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
    e.preventDefault();

    let nextIndex: number;
    if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = items.length - 1;
    else if (e.key === "ArrowRight") nextIndex = (index + 1) % items.length;
    else nextIndex = (index - 1 + items.length) % items.length;

    onChange(items[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#E4E7EC]",
        "p-1.5 border border-[#D0D5DD] max-w-full flex-nowrap shrink-0",
        "overflow-x-auto scrollbar-none scroll-smooth snap-x snap-mandatory shadow-inner/10",
        className
      )}
    >
      {items.map((tab, index) => {
        const active = activeTab === tab.id;

        return (
          <motion.button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
            id={`${idPrefix}-tab-${tab.id}`}
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            whileTap={{ scale: 0.97 }}
            transition={btnSpring}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={cn(
              "px-4.5 py-2 sm:px-5 sm:py-2.5 rounded-full font-cormorant text-sm sm:text-base font-semibold",
              "whitespace-nowrap shrink-0 select-none cursor-pointer transition-all duration-200 snap-start tracking-wide",
              active
                ? "bg-forest-green text-white shadow-sm font-bold"
                : "text-[#1E293B] hover:text-forest-green hover:bg-white/80",
              pillClassName
            )}
          >
            {tab.label}
          </motion.button>
        );
      })}
    </div>
  );
}
