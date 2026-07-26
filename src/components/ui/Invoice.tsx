
export default function Invoice() {
    return (
        <div className="w-[595px] h-[842px] p-6 bg-white inline-flex justify-start items-start gap-2.5 overflow-hidden">
            <div className="w-[531px] h-[778px] inline-flex flex-col justify-start items-center gap-80">
                <div className="self-stretch flex flex-col justify-start items-start gap-12">
                    <div className="self-stretch flex flex-col justify-start items-start gap-6">
                        <div className="self-stretch inline-flex justify-start items-center gap-32">
                            <img className="w-44 h-14" src="https://placehold.co/171x58" />
                            <div className="size- flex justify-start items-center gap-1">
                                <div className="justify-start text-emerald-950 text-sm font-bold font-['Inter'] leading-5">INVOICE</div>
                                <div className="justify-start text-color-azure-27 text-sm font-semibold font-['Inter'] capitalize leading-4 tracking-wide">- 123456 - 20/02/2026</div>
                            </div>
                        </div>
                        <div className="self-stretch inline-flex justify-between items-center">
                            <div className="size- inline-flex flex-col justify-start items-start gap-2">
                                <div className="self-stretch flex flex-col justify-start items-start gap-1">
                                    <div className="self-stretch justify-start text-color-black-solid text-xs font-semibold font-['Inter'] leading-4">From:</div>
                                </div>
                                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                                    <div className="self-stretch justify-start text-gray-500 text-xs font-semibold font-['Inter'] leading-4">T&amp;J Wholesale
                                    </div>
                                    <div className="self-stretch justify-start text-gray-500 text-xs font-normal font-['Inter'] leading-4">Unit 8</div>
                                </div>
                                <div className="justify-start text-gray-500 text-xs font-normal font-['Inter'] leading-4">New Covent Garden
                                    London SW2</div>
                            </div>
                            <div className="w-44 inline-flex flex-col justify-start items-start gap-2">
                                <div className="self-stretch flex flex-col justify-start items-start gap-1">
                                    <div className="self-stretch justify-start text-color-black-solid text-xs font-semibold font-['Inter'] leading-4">To:</div>
                                </div>
                                <div className="self-stretch flex flex-col justify-start items-start gap-3">
                                    <div className="self-stretch flex flex-col justify-start items-start gap-2">
                                        <div className="self-stretch justify-start text-gray-500 text-xs font-semibold font-['Inter'] leading-4">Alice Chef
                                        </div>
                                        <div className="self-stretch justify-start text-gray-500 text-xs font-normal font-['Inter'] leading-4">92-96 De Beauvoire Road
                                        </div>
                                    </div>
                                    <div className="self-stretch justify-start text-gray-500 text-xs font-normal font-['Inter'] leading-4">London Nl 4EN</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="self-stretch inline-flex justify-start items-center gap-2">
                        <div className="flex-1 inline-flex flex-col justify-start items-start gap-4">
                            <div className="self-stretch flex flex-col justify-start items-start gap-3">
                                <div className="self-stretch flex flex-col justify-start items-start gap-3">
                                    <div className="self-stretch inline-flex justify-start items-start gap-6">
                                        <div className="flex-1 justify-start text-gray-500 text-[8px] font-semibold font-['Inter'] capitalize leading-3 tracking-tight">Product</div>
                                        <div className="flex-1 justify-start text-gray-500 text-[8px] font-semibold font-['Inter'] capitalize leading-3 tracking-tight">Category</div>
                                        <div className="flex-1 justify-start text-gray-500 text-[8px] font-semibold font-['Inter'] capitalize leading-3 tracking-tight">Unit</div>
                                        <div className="w-16 text-center justify-start text-gray-500 text-[8px] font-semibold font-['Inter'] capitalize leading-3 tracking-tight">Price</div>
                                        <div className="justify-start text-gray-500 text-[8px] font-semibold font-['Inter'] capitalize leading-3 tracking-tight">Qty</div>
                                        <div className="w-16 text-center justify-start text-gray-500 text-[8px] font-semibold font-['Inter'] capitalize leading-3 tracking-tight">Amount</div>
                                    </div>
                                    <div className="self-stretch inline-flex justify-start items-start gap-6">
                                        <div className="flex-1 justify-start text-zinc-900 text-[10px] font-semibold font-['Inter'] leading-4">Carrots</div>
                                        <div className="flex-1 justify-start text-zinc-900 text-[10px] font-medium font-['Inter'] leading-4">Dirty</div>
                                        <div className="flex-1 justify-start text-zinc-900 text-[10px] font-medium font-['Inter'] leading-4">kg</div>
                                        <div className="w-16 text-right justify-start text-zinc-900 text-[10px] font-medium font-['Inter'] leading-4">£3,000.00</div>
                                        <div className="w-4 text-center justify-start text-zinc-900 text-[10px] font-medium font-['Inter'] leading-4">1</div>
                                        <div className="w-16 text-right justify-start text-zinc-900 text-[10px] font-medium font-['Inter'] leading-4">£3,000.00</div>
                                    </div>
                                    <div className="self-stretch inline-flex justify-start items-start gap-6">
                                        <div className="flex-1 justify-start text-zinc-900 text-[10px] font-semibold font-['Inter'] leading-4">Onions</div>
                                        <div className="flex-1 justify-start text-zinc-900 text-[10px] font-medium font-['Inter'] leading-4">Red</div>
                                        <div className="flex-1 justify-start text-zinc-900 text-[10px] font-medium font-['Inter'] leading-4">kg</div>
                                        <div className="w-16 text-right justify-start text-zinc-900 text-[10px] font-medium font-['Inter'] leading-4">£3,000.00</div>
                                        <div className="w-4 text-center justify-start text-zinc-900 text-[10px] font-medium font-['Inter'] leading-4">1</div>
                                        <div className="w-16 text-right justify-start text-zinc-900 text-[10px] font-medium font-['Inter'] leading-4">£3,000.00</div>
                                    </div>
                                    <div className="self-stretch h-0 outline outline-1 outline-offset-[-0.50px] outline-gray-300" />
                                </div>
                                <div className="self-stretch flex flex-col justify-start items-start gap-3">
                                    <div className="self-stretch flex flex-col justify-start items-start gap-3">
                                        <div className="self-stretch inline-flex justify-between items-center">
                                            <div className="justify-start text-gray-500 text-[10px] font-semibold font-['Inter'] leading-4">Subtotal</div>
                                            <div className="text-right justify-start text-zinc-900 text-[10px] font-medium font-['Inter'] leading-4">£6,000.00</div>
                                        </div>
                                        <div className="self-stretch inline-flex justify-between items-center">
                                            <div className="justify-start text-gray-500 text-[10px] font-semibold font-['Inter'] leading-4">Delivery</div>
                                            <div className="text-right justify-start text-zinc-900 text-[10px] font-medium font-['Inter'] leading-4">£600.00</div>
                                        </div>
                                        <div className="self-stretch inline-flex justify-between items-center">
                                            <div className="justify-start text-gray-500 text-[10px] font-semibold font-['Inter'] leading-4">VAT (10%)</div>
                                            <div className="text-right justify-start text-zinc-900 text-[10px] font-medium font-['Inter'] leading-4">£600.00</div>
                                        </div>
                                    </div>
                                    <div className="self-stretch h-0 outline outline-[0.50px] outline-offset-[-0.25px] outline-gray-300" />
                                </div>
                                <div className="self-stretch inline-flex justify-between items-center">
                                    <div className="size- flex justify-start items-start gap-0.5">
                                        <div className="justify-start text-zinc-900 text-xs font-bold font-['Inter'] leading-4">Total</div>
                                        <div className="justify-start text-gray-500 text-xs font-bold font-['Inter'] leading-4">(USD)</div>
                                    </div>
                                    <div className="text-right justify-start text-emerald-950 text-xs font-bold font-['Inter'] leading-4">£6,600.00</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="self-stretch text-center justify-start text-gray-500 text-[8px] font-semibold font-['Inter'] capitalize leading-3 tracking-tight">TU Wholesale Ltd Bank Account 1234 5678 Sort Code 20 20 20</div>
            </div>
        </div>
    )
}
