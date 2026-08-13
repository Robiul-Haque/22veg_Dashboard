import { ChevronLeft } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  title: string;
  current: string;

  onBack?: () => void;
}

const PageSectionHeader = ({ title, current, onBack }: Props) => {
  return (
    <div className="rounded-3xl border border-[#F4F4F4] bg-white p-4 sm:p-6 shadow-xs text-left">
      <div className="flex items-center justify-between min-w-0">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          {onBack && (
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 600, damping: 15 }}
              onClick={onBack}
              className="w-8 h-8 rounded-full bg-[#F6F7F4] hover:bg-[#EAECE9] border border-[#E0E2DF] flex items-center justify-center text-[#013220] transition cursor-pointer shrink-0"
              aria-label="Go back"
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.button>
          )}

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0 font-cormorant leading-tight">
            <span className="text-lg sm:text-xl font-medium text-[#737373]">
              {title}
            </span>

            <span className="text-xl sm:text-2xl text-[#111827] select-none">
              /
            </span>

            <span className="text-lg sm:text-xl font-medium text-[#111827] capitalize">
              {current}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageSectionHeader;