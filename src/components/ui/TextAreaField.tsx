
export function TextAreaField({
    label,
    name,
    value,
    placeholder,
    onChange,
}: any) {
    return (
        <div className="flex w-full flex-col gap-2">
            <label className="text-sm font-semibold leading-6 text-neutral-900">
                {label}
            </label>

            <textarea
                rows={3}
                name={name}
                value={value ?? ""}
                placeholder={placeholder}
                onChange={onChange}
                className="resize-none rounded-lg bg-neutral-50 p-3 text-xs leading-4 text-neutral-600 outline outline-1 outline-offset-[-1px] outline-zinc-100 placeholder:text-neutral-400"
            />
        </div>
    );
}