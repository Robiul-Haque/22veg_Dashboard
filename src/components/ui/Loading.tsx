import { Leaf } from "lucide-react";

interface LoadingProps {
  text?: string;
  fullScreen?: boolean;
  className?: string;
  variant?: "skeleton" | "spinner";
}

export default function Loading({
  text = "Loading content...",
  fullScreen = false,
  className = "",
  variant = "skeleton",
}: LoadingProps) {
  if (variant === "skeleton") {
    return (
      <div
        className={`w-full font-cormorant animate-pulse space-y-4 p-4 sm:p-6 bg-white rounded-3xl border border-[#F4F4F4] shadow-xs ${
          fullScreen ? "min-h-screen" : "min-h-[250px]"
        } ${className}`}
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#F4F4F4]">
          <div className="space-y-2">
            <div className="h-6 w-40 bg-[#DCE0D9] rounded-lg" />
            <div className="h-3.5 w-60 bg-[#E9EBE8] rounded" />
          </div>
          <div className="h-9 w-28 bg-[#F0F2EE] rounded-xl" />
        </div>
        <div className="space-y-3 pt-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-12 w-full bg-[#FAFAF8] border border-[#F0F0EE] rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`
        flex flex-col items-center justify-center gap-4 font-cormorant
        ${fullScreen ? "min-h-screen" : "min-h-[280px]"}
        ${className}
      `}
    >
      <div className="relative flex items-center justify-center">
        <div className="w-12 h-12 rounded-2xl bg-[#EDF8F2] flex items-center justify-center text-[#013220] border border-[#013220]/20 animate-bounce">
          <Leaf className="w-6 h-6" />
        </div>
      </div>
      <p className="text-sm font-medium text-[#64748B]">{text}</p>
    </div>
  );
}
