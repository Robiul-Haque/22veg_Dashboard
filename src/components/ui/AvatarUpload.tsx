import { Camera, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Props {
  image?: string | null;
  file?: File | null;
  onChange?: (file: File | null) => void;
}

export default function AvatarUpload({ image, file, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState("");
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    }

    setPreview(image || "");
  }, [file, image]);

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    onChange?.(selectedFile);

    // same file আবার select করলেও যেন change event fire হয়
    e.target.value = "";
  };

  return (
    <div className="relative h-20 w-20">
      {preview && !hasError ? (
        <img
          src={preview}
          alt="Avatar"
          crossOrigin="anonymous"
          className="h-full w-full rounded-full object-cover"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-400">
          <User className="h-8 w-8 text-slate-400" />
        </div>
      )}

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="absolute bottom-0 right-0 flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white"
      >
        <Camera className="h-3.5 w-3.5 text-teal-800" />
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleSelect}
      />
    </div>
  );
}