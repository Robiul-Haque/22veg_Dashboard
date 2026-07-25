
export default function PaymentDetails() {
  return (
    <div className="self-stretch p-8 bg-white rounded-2xl inline-flex flex-col justify-start items-start gap-8">
      <div className="self-stretch inline-flex justify-between items-start">
        <div className="size- inline-flex flex-col justify-start items-start gap-3">
          <div className="size- flex flex-col justify-center items-start gap-2">
            <div className="justify-start text-neutral-900 text-2xl font-semibold font-['Cormorant_Garamond'] leading-9">Payment Settings</div>
          </div>
          <div className="justify-start text-slate-500 text-base font-normal font-['Cormorant_Garamond'] leading-6">Manage your payment method and credit account.</div>
        </div>
        <div className="size- px-5 py-2.5 bg-green-600/0 rounded-xl outline outline-1 outline-offset-[-1px] outline-green-600 flex justify-start items-center gap-2">
          <div className="justify-start text-green-600 text-lg font-bold font-['Cormorant_Garamond'] leading-6">Credit Request</div>
          <div className="size-5 relative overflow-hidden">
            <div className="size-2 left-[5.83px] top-[5.83px] absolute outline outline-[1.25px] outline-offset-[-0.63px] outline-green-600" />
            <div className="size-2 left-[5.83px] top-[5.83px] absolute outline outline-[1.25px] outline-offset-[-0.63px] outline-green-600" />
          </div>
        </div>
      </div>
      <div className="self-stretch h-px relative bg-zinc-100 rounded-[1px]" />
      <div className="self-stretch flex flex-col justify-end items-end gap-8">
        <div className="self-stretch inline-flex justify-start items-start gap-6">
          <div className="flex-1 inline-flex flex-col justify-start items-start gap-6">
            <div className="self-stretch flex flex-col justify-start items-start gap-6">
              <div className="self-stretch flex flex-col justify-start items-start gap-3">
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="justify-start text-neutral-900 text-sm font-semibold font-['Cormorant_Garamond'] leading-6">Account Name</div>
                  <div className="self-stretch p-3 bg-neutral-50 rounded-lg outline outline-1 outline-offset-[-1px] outline-zinc-100 inline-flex justify-start items-center overflow-hidden">
                    <div className="justify-start text-neutral-600 text-xs font-normal font-['Cormorant_Garamond'] leading-4">type your company name</div>
                  </div>
                </div>
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="justify-start text-neutral-900 text-sm font-semibold font-['Cormorant_Garamond'] leading-6">Bank Name</div>
                  <div className="self-stretch p-3 bg-neutral-50 rounded-lg outline outline-1 outline-offset-[-1px] outline-zinc-100 inline-flex justify-start items-center overflow-hidden">
                    <div className="justify-start text-neutral-600 text-xs font-normal font-['Cormorant_Garamond'] leading-4">type your registration number</div>
                  </div>
                </div>
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="justify-start text-neutral-900 text-sm font-semibold font-['Cormorant_Garamond'] leading-6">Bank Address</div>
                  <div className="self-stretch p-3 bg-neutral-50 rounded-lg outline outline-1 outline-offset-[-1px] outline-zinc-100 inline-flex justify-start items-center overflow-hidden">
                    <div className="justify-start text-neutral-600 text-xs font-normal font-['Cormorant_Garamond'] leading-4">type your registration number</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1 inline-flex flex-col justify-start items-start gap-6">
            <div className="self-stretch flex flex-col justify-start items-start gap-6">
              <div className="self-stretch flex flex-col justify-start items-start gap-3">
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="justify-start text-neutral-900 text-sm font-semibold font-['Cormorant_Garamond'] leading-6">Account Number</div>
                  <div className="self-stretch p-3 bg-neutral-50 rounded-lg outline outline-1 outline-offset-[-1px] outline-zinc-100 inline-flex justify-start items-center overflow-hidden">
                    <div className="justify-start text-neutral-600 text-xs font-normal font-['Cormorant_Garamond'] leading-4">type your company name</div>
                  </div>
                </div>
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="justify-start text-neutral-900 text-sm font-semibold font-['Cormorant_Garamond'] leading-6">Sort Code</div>
                  <div className="self-stretch p-3 bg-neutral-50 rounded-lg outline outline-1 outline-offset-[-1px] outline-zinc-100 inline-flex justify-start items-center overflow-hidden">
                    <div className="justify-start text-neutral-600 text-xs font-normal font-['Cormorant_Garamond'] leading-4">type your registration number</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-48 p-3 bg-green-600 rounded-lg inline-flex justify-center items-center gap-3">
          <div className="justify-start text-white text-sm font-bold font-['Cormorant_Garamond'] leading-5">Save Changes</div>
        </div>
      </div>
    </div>
  )
}
