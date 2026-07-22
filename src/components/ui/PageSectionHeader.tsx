import { ChevronLeft } from "lucide-react";

interface Props {
  title: string;
  current: string;

  onBack?: () => void;
}

const PageSectionHeader = ({
  title,
  current,
  onBack,
}: Props) => {
  return (
    <div className="rounded-3xl bg-white p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBack}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5F5F5] transition hover:bg-[#ECECEC]"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex items-center gap-2">
            <span className="font-cormorant text-xl font-medium text-[#737373]">
              {title}
            </span>

            <span className="font-cormorant text-2xl text-[#111827]">
              /
            </span>

            <span className="font-cormorant text-xl font-medium text-[#111827]">
              {current}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageSectionHeader;