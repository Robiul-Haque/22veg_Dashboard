export default function BillingSubscription() {
  return (
    <div className="self-stretch p-8 bg-white rounded-2xl inline-flex flex-col justify-start items-start gap-8">
      <div className="self-stretch inline-flex justify-start items-start gap-8">
        <div className="size- inline-flex flex-col justify-start items-start gap-3">
          <div className="justify-start text-neutral-900 text-2xl font-semibold font-['Cormorant_Garamond'] leading-9">Billing &amp; Subscription</div>
          <div className="justify-start text-slate-500 text-base font-normal font-['Cormorant_Garamond'] leading-6">Manage your subscription, invoices, payment methods, and billing preferences.</div>
        </div>
      </div>
      <div className="self-stretch h-px relative bg-gray-100 rounded-[1px]" />
      <div className="self-stretch p-6 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-gray-100 flex flex-col justify-start items-end">
        <div className="self-stretch flex flex-col justify-start items-start gap-6">
          <div className="self-stretch inline-flex justify-between items-center">
            <div className="size- inline-flex flex-col justify-start items-start gap-3">
              <div className="self-stretch flex flex-col justify-start items-start">
                <div className="justify-start text-gray-400 text-xs font-semibold font-['Inter'] uppercase leading-4 tracking-wide">Current Plan</div>
              </div>
              <div className="size- inline-flex justify-start items-center gap-3">
                <div className="justify-start text-gray-900 text-lg font-bold font-['Plus_Jakarta_Sans'] leading-7">Supplier Single User Plan</div>
                <div className="size- px-2.5 py-0.5 bg-green-50 rounded-full flex justify-start items-center gap-1.5">
                  <div className="size-1.5 relative bg-green-500 rounded-full" />
                  <div className="justify-start text-green-700 text-xs font-medium font-['Inter'] leading-4">Active</div>
                </div>
              </div>
            </div>
            <div className="w-14 inline-flex flex-col justify-start items-start">
              <div className="self-stretch flex flex-col justify-start items-end">
                <div className="text-right justify-start text-green-600 text-2xl font-extrabold font-['Plus_Jakarta_Sans'] leading-8">£30</div>
              </div>
              <div className="self-stretch flex flex-col justify-start items-end">
                <div className="text-right justify-start text-gray-400 text-xs font-normal font-['Inter'] leading-4">per month</div>
              </div>
            </div>
          </div>
          <div className="self-stretch inline-flex justify-start items-start gap-6">
            <div className="flex-1 p-3 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-gray-100 inline-flex flex-col justify-start items-start gap-3">
              <div className="self-stretch flex flex-col justify-start items-start gap-1">
                <div className="self-stretch flex flex-col justify-start items-center">
                  <div className="size-4 relative overflow-hidden">
                    <div className="w-0 h-[2.67px] left-[5.33px] top-[1.33px] absolute outline outline-[1.33px] outline-offset-[-0.67px] outline-neutral-500" />
                    <div className="w-0 h-[2.67px] left-[10.67px] top-[1.33px] absolute outline outline-[1.33px] outline-offset-[-0.67px] outline-neutral-500" />
                    <div className="size-3 left-[2px] top-[2.67px] absolute outline outline-[1.33px] outline-offset-[-0.67px] outline-neutral-500" />
                    <div className="w-3 h-0 left-[2px] top-[6.67px] absolute outline outline-[1.33px] outline-offset-[-0.67px] outline-neutral-500" />
                  </div>
                </div>
                <div className="self-stretch h-5 pt-1.5 flex flex-col justify-start items-center">
                  <div className="text-center justify-start text-neutral-500 text-xs font-normal font-['Inter'] leading-4">Renewal Date</div>
                </div>
              </div>
              <div className="self-stretch h-5 pt-0.5 flex flex-col justify-start items-center">
                <div className="text-center justify-start text-slate-800 text-sm font-medium font-['Inter'] leading-5">22 July 2026</div>
              </div>
            </div>
            <div className="flex-1 p-3 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-gray-100 inline-flex flex-col justify-start items-start gap-3">
              <div className="self-stretch flex flex-col justify-start items-start gap-1">
                <div className="self-stretch flex flex-col justify-start items-center">
                  <div className="size-4 relative overflow-hidden">
                    <div className="w-3 h-1.5 left-[2px] top-[2px] absolute outline outline-[1.33px] outline-offset-[-0.67px] outline-neutral-500" />
                    <div className="size-[3.33px] left-[10.67px] top-[2px] absolute outline outline-[1.33px] outline-offset-[-0.67px] outline-neutral-500" />
                    <div className="w-3 h-1.5 left-[2px] top-[8px] absolute outline outline-[1.33px] outline-offset-[-0.67px] outline-neutral-500" />
                    <div className="size-[3.33px] left-[2px] top-[10.67px] absolute outline outline-[1.33px] outline-offset-[-0.67px] outline-neutral-500" />
                  </div>
                </div>
                <div className="self-stretch pt-1.5 flex flex-col justify-start items-center">
                  <div className="text-center justify-start text-neutral-500 text-xs font-normal font-['Inter'] leading-4">Auto Renewal</div>
                </div>
              </div>
              <div className="self-stretch h-5 pt-0.5 flex flex-col justify-start items-center">
                <div className="text-center justify-start text-slate-800 text-sm font-medium font-['Inter'] leading-5">Enabled</div>
              </div>
            </div>
            <div className="flex-1 p-3 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-gray-100 inline-flex flex-col justify-start items-start gap-3">
              <div className="self-stretch flex flex-col justify-start items-start gap-1">
                <div className="self-stretch flex flex-col justify-start items-center">
                  <div className="size-4 relative overflow-hidden">
                    <div className="size-3.5 left-[1.33px] top-[1.33px] absolute outline outline-[1.33px] outline-offset-[-0.67px] outline-neutral-500" />
                    <div className="w-[2.67px] h-1.5 left-[8px] top-[4px] absolute outline outline-[1.33px] outline-offset-[-0.67px] outline-neutral-500" />
                  </div>
                </div>
                <div className="self-stretch h-5 pt-1.5 flex flex-col justify-start items-center">
                  <div className="text-center justify-start text-neutral-500 text-xs font-normal font-['Inter'] leading-4">Billing Cycle</div>
                </div>
              </div>
              <div className="self-stretch h-5 pt-0.5 flex flex-col justify-start items-center">
                <div className="text-center justify-start text-slate-800 text-sm font-medium font-['Inter'] leading-5">Monthly</div>
              </div>
            </div>
          </div>
        </div>
        <div className="size- pt-8 inline-flex justify-start items-center gap-6">
          <div className="size- px-5 py-2.5 rounded-xl outline outline-1 outline-offset-[-1px] outline-red-100 inline-flex flex-col justify-center items-center">
            <div className="text-center justify-start text-red-600 text-sm font-medium font-['Inter'] leading-5">Cancel Subscription</div>
          </div>
          <div className="size- px-5 py-2.5 bg-green-600 rounded-xl flex justify-start items-center gap-1.5">
            <div className="size-3.5 relative overflow-hidden">
              <div className="w-2.5 h-3 left-[1.75px] top-[1.16px] absolute outline outline-1 outline-offset-[-0.58px] outline-white" />
            </div>
            <div className="text-center justify-start text-white text-sm font-medium font-['Inter'] leading-5">Upgrade Plan</div>
          </div>
        </div>
      </div>
      <div className="self-stretch h-px relative bg-gray-100 rounded-[1px]" />
      <div className="self-stretch rounded-xl outline outline-1 outline-offset-[-1px] outline-zinc-100 inline-flex justify-center items-start">
        <div className="flex-1 inline-flex flex-col justify-start items-start">
          <div className="self-stretch h-14 p-3 bg-zinc-100 rounded-tl-xl flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="justify-start text-neutral-900 text-base font-normal font-['Cormorant_Garamond'] leading-6 line-clamp-1">ID</div>
          </div>
          <div className="self-stretch h-16 p-3 border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="justify-start text-Text-Color text-base font-normal font-['Cormorant_Garamond'] leading-6 line-clamp-1">#72648252</div>
          </div>
          <div className="self-stretch h-16 p-3 border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="justify-start text-Text-Color text-base font-normal font-['Cormorant_Garamond'] leading-6 line-clamp-1">#C5B9D8F4</div>
          </div>
          <div className="self-stretch h-16 p-3 border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="justify-start text-Text-Color text-base font-normal font-['Cormorant_Garamond'] leading-6 line-clamp-1">#A1D6E0B8</div>
          </div>
          <div className="self-stretch h-16 p-3 border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="justify-start text-Text-Color text-base font-normal font-['Cormorant_Garamond'] leading-6 line-clamp-1">#FFD7C1A0</div>
          </div>
          <div className="self-stretch h-16 p-3 border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="justify-start text-Text-Color text-base font-normal font-['Cormorant_Garamond'] leading-6 line-clamp-1">#E3A0B5D2</div>
          </div>
          <div className="self-stretch h-16 p-3 border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="justify-start text-Text-Color text-base font-normal font-['Cormorant_Garamond'] leading-6 line-clamp-1">#84C7D0E1</div>
          </div>
          <div className="self-stretch h-16 p-3 border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="justify-start text-Text-Color text-base font-normal font-['Cormorant_Garamond'] leading-6 line-clamp-1">#FFC1A7E4</div>
          </div>
          <div className="self-stretch h-16 p-3 border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="justify-start text-Text-Color text-base font-normal font-['Cormorant_Garamond'] leading-6 line-clamp-1">#B9D6D7C3</div>
          </div>
          <div className="self-stretch h-16 p-3 rounded-bl-xl border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="justify-start text-Text-Color text-base font-normal font-['Cormorant_Garamond'] leading-6 line-clamp-1">#A3C8C9D4</div>
          </div>
        </div>
        <div className="flex-1 inline-flex flex-col justify-start items-center">
          <div className="self-stretch h-14 p-3 bg-zinc-100 flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="justify-start text-neutral-900 text-base font-normal font-['Cormorant_Garamond'] leading-6 line-clamp-1">Date</div>
          </div>
          <div className="self-stretch h-16 p-3 bg-Background-bg-secondary border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="w-44 flex-1 flex flex-col justify-center items-center gap-1">
              <div className="justify-start text-Text-Color text-base font-normal font-['Cormorant_Garamond'] leading-6 line-clamp-1">05 Feb, 2025</div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 bg-Background-bg-secondary border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="w-44 flex-1 flex flex-col justify-center items-center gap-1">
              <div className="justify-start text-Text-Color text-base font-normal font-['Cormorant_Garamond'] leading-6 line-clamp-1">06 Feb, 2025</div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 bg-Background-bg-secondary border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="w-44 flex-1 flex flex-col justify-center items-center gap-1">
              <div className="justify-start text-Text-Color text-base font-normal font-['Cormorant_Garamond'] leading-6 line-clamp-1">07 Feb, 2025</div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 bg-Background-bg-secondary border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="w-44 flex-1 flex flex-col justify-center items-center gap-1">
              <div className="justify-start text-Text-Color text-base font-normal font-['Cormorant_Garamond'] leading-6 line-clamp-1">08 Feb, 2025</div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 bg-Background-bg-secondary border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="w-44 flex-1 flex flex-col justify-center items-center gap-1">
              <div className="justify-start text-Text-Color text-base font-normal font-['Cormorant_Garamond'] leading-6 line-clamp-1">09 Feb, 2025</div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 bg-Background-bg-secondary border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="w-44 flex-1 flex flex-col justify-center items-center gap-1">
              <div className="justify-start text-Text-Color text-base font-normal font-['Cormorant_Garamond'] leading-6 line-clamp-1">10 Feb, 2025</div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 bg-Background-bg-secondary border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="w-44 flex-1 flex flex-col justify-center items-center gap-1">
              <div className="justify-start text-Text-Color text-base font-normal font-['Cormorant_Garamond'] leading-6 line-clamp-1">11 Feb, 2025</div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 bg-Background-bg-secondary border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="w-44 flex-1 flex flex-col justify-center items-center gap-1">
              <div className="justify-start text-Text-Color text-base font-normal font-['Cormorant_Garamond'] leading-6 line-clamp-1">12 Feb, 2025</div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 bg-Background-bg-secondary border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="w-44 flex-1 flex flex-col justify-center items-center gap-1">
              <div className="justify-start text-Text-Color text-base font-normal font-['Cormorant_Garamond'] leading-6 line-clamp-1">15 Mar, 2025</div>
            </div>
          </div>
        </div>
        <div className="flex-1 inline-flex flex-col justify-start items-center">
          <div className="self-stretch h-14 p-3 bg-zinc-100 flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="justify-start text-neutral-900 text-base font-normal font-['Cormorant_Garamond'] leading-6 line-clamp-1">Amount</div>
          </div>
          <div className="self-stretch h-16 p-3 border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="self-stretch h-10 inline-flex justify-start items-center gap-3">
              <div className="flex-1 inline-flex flex-col justify-center items-center gap-1">
                <div className="justify-start text-neutral-600 text-xl font-medium font-['Cormorant_Garamond'] leading-6 line-clamp-1">£22.00</div>
              </div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="self-stretch h-10 inline-flex justify-start items-center gap-3">
              <div className="flex-1 inline-flex flex-col justify-center items-center gap-1">
                <div className="justify-start text-neutral-600 text-xl font-medium font-['Cormorant_Garamond'] leading-6 line-clamp-1">£19.99</div>
              </div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="self-stretch h-10 inline-flex justify-start items-center gap-3">
              <div className="flex-1 inline-flex flex-col justify-center items-center gap-1">
                <div className="justify-start text-neutral-600 text-xl font-medium font-['Cormorant_Garamond'] leading-6 line-clamp-1">£40.00</div>
              </div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="self-stretch h-10 inline-flex justify-start items-center gap-3">
              <div className="flex-1 inline-flex flex-col justify-center items-center gap-1">
                <div className="justify-start text-neutral-600 text-xl font-medium font-['Cormorant_Garamond'] leading-6 line-clamp-1">£30.00</div>
              </div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="self-stretch h-10 inline-flex justify-start items-center gap-3">
              <div className="flex-1 inline-flex flex-col justify-center items-center gap-1">
                <div className="justify-start text-neutral-600 text-xl font-medium font-['Cormorant_Garamond'] leading-6 line-clamp-1">£25.00</div>
              </div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="self-stretch h-10 inline-flex justify-start items-center gap-3">
              <div className="flex-1 inline-flex flex-col justify-center items-center gap-1">
                <div className="justify-start text-neutral-600 text-xl font-medium font-['Cormorant_Garamond'] leading-6 line-clamp-1">£35.75</div>
              </div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="self-stretch h-10 inline-flex justify-start items-center gap-3">
              <div className="flex-1 inline-flex flex-col justify-center items-center gap-1">
                <div className="justify-start text-neutral-600 text-xl font-medium font-['Cormorant_Garamond'] leading-6 line-clamp-1">£18.50</div>
              </div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="self-stretch h-10 inline-flex justify-start items-center gap-3">
              <div className="flex-1 inline-flex flex-col justify-center items-center gap-1">
                <div className="justify-start text-neutral-600 text-xl font-medium font-['Cormorant_Garamond'] leading-6 line-clamp-1">£19.99</div>
              </div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 border-b border-Border-border-primary flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="self-stretch h-10 inline-flex justify-start items-center gap-3">
              <div className="flex-1 inline-flex flex-col justify-center items-center gap-1">
                <div className="justify-start text-neutral-600 text-xl font-medium font-['Cormorant_Garamond'] leading-6 line-clamp-1">£29.99</div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex-1 inline-flex flex-col justify-start items-center">
          <div className="self-stretch h-14 p-3 bg-zinc-100 flex flex-col justify-center items-center gap-2 overflow-hidden">
            <div className="size- flex flex-col justify-start items-start gap-1.5">
              <div className="justify-start text-neutral-900 text-base font-normal font-['Cormorant_Garamond'] leading-6 line-clamp-1">Status</div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 bg-Background-bg-secondary border-b border-Border-border-primary flex flex-col justify-center items-center gap-2.5 overflow-hidden">
            <div className="size- px-2.5 py-0.5 bg-green-50 rounded-full inline-flex justify-start items-center gap-1.5">
              <div className="size-1.5 relative bg-green-500 rounded-full" />
              <div className="justify-start text-green-700 text-xs font-medium font-['Inter'] leading-4">Paid</div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 bg-Background-bg-secondary border-b border-Border-border-primary flex flex-col justify-center items-center gap-2.5 overflow-hidden">
            <div className="size- px-2.5 py-0.5 bg-red-50 rounded-full inline-flex justify-start items-center gap-1.5">
              <div className="size-1.5 relative bg-red-500 rounded-full" />
              <div className="justify-start text-red-600 text-xs font-medium font-['Inter'] leading-4">Failed</div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 bg-Background-bg-secondary border-b border-Border-border-primary flex flex-col justify-center items-center gap-2.5 overflow-hidden">
            <div className="size- px-2.5 py-0.5 bg-green-50 rounded-full inline-flex justify-start items-center gap-1.5">
              <div className="size-1.5 relative bg-green-500 rounded-full" />
              <div className="justify-start text-green-700 text-xs font-medium font-['Inter'] leading-4">Paid</div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 bg-Background-bg-secondary border-b border-Border-border-primary flex flex-col justify-center items-center gap-2.5 overflow-hidden">
            <div className="size- px-2.5 py-0.5 bg-green-50 rounded-full inline-flex justify-start items-center gap-1.5">
              <div className="size-1.5 relative bg-green-500 rounded-full" />
              <div className="justify-start text-green-700 text-xs font-medium font-['Inter'] leading-4">Paid</div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 bg-Background-bg-secondary border-b border-Border-border-primary flex flex-col justify-center items-center gap-2.5 overflow-hidden">
            <div className="size- px-2.5 py-0.5 bg-green-50 rounded-full inline-flex justify-start items-center gap-1.5">
              <div className="size-1.5 relative bg-green-500 rounded-full" />
              <div className="justify-start text-green-700 text-xs font-medium font-['Inter'] leading-4">Paid</div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 bg-Background-bg-secondary border-b border-Border-border-primary flex flex-col justify-center items-center gap-2.5 overflow-hidden">
            <div className="size- px-2.5 py-0.5 bg-green-50 rounded-full inline-flex justify-start items-center gap-1.5">
              <div className="size-1.5 relative bg-green-500 rounded-full" />
              <div className="justify-start text-green-700 text-xs font-medium font-['Inter'] leading-4">Paid</div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 bg-Background-bg-secondary border-b border-Border-border-primary flex flex-col justify-center items-center gap-2.5 overflow-hidden">
            <div className="size- px-2.5 py-0.5 bg-red-50 rounded-full inline-flex justify-start items-center gap-1.5">
              <div className="size-1.5 relative bg-red-500 rounded-full" />
              <div className="justify-start text-red-600 text-xs font-medium font-['Inter'] leading-4">Failed</div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 bg-Background-bg-secondary border-b border-Border-border-primary flex flex-col justify-center items-center gap-2.5 overflow-hidden">
            <div className="size- px-2.5 py-0.5 bg-red-50 rounded-full inline-flex justify-start items-center gap-1.5">
              <div className="size-1.5 relative bg-red-500 rounded-full" />
              <div className="justify-start text-red-600 text-xs font-medium font-['Inter'] leading-4">Failed</div>
            </div>
          </div>
          <div className="self-stretch h-16 p-3 bg-Background-bg-secondary border-b border-Border-border-primary flex flex-col justify-center items-center gap-2.5 overflow-hidden">
            <div className="size- px-2.5 py-0.5 bg-red-50 rounded-full inline-flex justify-start items-center gap-1.5">
              <div className="size-1.5 relative bg-red-500 rounded-full" />
              <div className="justify-start text-red-600 text-xs font-medium font-['Inter'] leading-4">Failed</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
