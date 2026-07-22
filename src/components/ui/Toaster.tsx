"use client";

import { Toaster as SonnerToaster } from "sonner";

interface ToasterProps {
  position?:
    | "top-left"
    | "top-center"
    | "top-right"
    | "bottom-left"
    | "bottom-center"
    | "bottom-right";
  richColors?: boolean;
  closeButton?: boolean;
}

export function Toaster({
  position = "top-right",
  richColors = true,
  closeButton = true,
}: ToasterProps) {
  return (
    <SonnerToaster
      position={position}
      richColors={richColors}
      closeButton={closeButton}
      toastOptions={{
        style: {
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "15px",
        },
      }}
    />
  );
}
