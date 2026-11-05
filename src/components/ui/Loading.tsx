import { Loader2 } from "lucide-react";

interface LoadingProps {
    text?: string;
    fullScreen?: boolean;
    className?: string;
}

export default function Loading({
    text = "Loading...",
    fullScreen = false,
    className = "",
}: LoadingProps) {
    return (
        <div
            className={`
        flex flex-col items-center justify-center gap-4
        ${fullScreen ? "min-h-screen" : "min-h-[300px]"}
        ${className}
      `}
        >
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
            <p className="text-sm text-neutral-500">{text}</p>
        </div>
    );
}