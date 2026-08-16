export function Field({ label, name, value, placeholder, onChange }: any) {
    return (
        <div className="flex w-full flex-col gap-2 font-cormorant">
            <label className="text-[15px] sm:text-base font-semibold leading-6 text-[#0A0A0A]">
                {label}
            </label>

            <input
                type="text"
                name={name}
                value={value ?? ""}
                placeholder={placeholder}
                onChange={onChange}
                className="h-11 rounded-xl bg-white border border-[#E5E7EB] px-3.5 sm:px-4 text-[15px] sm:text-base text-[#1E293B] placeholder:text-[#94A3B8] outline-none transition focus:border-forest-green focus:ring-2 focus:ring-forest-green/20"
            />
        </div>
    );
}