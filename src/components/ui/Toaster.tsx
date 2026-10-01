import { Toaster as SonnerToaster } from "sonner";

interface ToasterProps {
  position?: "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right";
  richColors?: boolean;
  closeButton?: boolean;
}

export function Toaster({ position = "top-right", richColors = false, closeButton = true }: ToasterProps) {
  return (
    <SonnerToaster
      position={position}
      richColors={richColors}
      closeButton={closeButton}
      toastOptions={{
        className: "!rounded-xl !border !border-[#E2E8F0] !bg-white/95 !backdrop-blur-md !shadow-md !py-2.5 !px-3.5 !text-[#0F172A] !max-w-md",
        style: {
          fontFamily: "'Cormorant Garamond', serif",
        },
        classNames: {
          title: "!text-[14px] !font-bold !text-[#0F172A] !leading-snug",
          description: "!text-[12px] !text-[#64748B] !mt-0.5 !leading-tight",
          actionButton: "!bg-forest-green !text-white !rounded-lg !px-2.5 !py-1 !font-medium !text-xs",
          cancelButton: "!bg-[#F1F5F9] !text-[#475569] !rounded-lg !px-2.5 !py-1 !text-xs",
          success: "!border-[#BBF7D0] !bg-[#F0FDF4]/95 !text-[#166534]",
          error: "!border-[#FECDD3] !bg-[#FFF1F2]/95 !text-[#9F1239]",
          info: "!border-[#BAE6FD] !bg-[#F0F9FF]/95 !text-[#0369A1]",
        },
      }}
    />
  );
}

export default Toaster;
