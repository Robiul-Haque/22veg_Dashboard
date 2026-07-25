
export default function Notifications() {
  return (
    <div className="self-stretch p-8 bg-white rounded-2xl inline-flex flex-col justify-start items-start gap-8">
      <div className="self-stretch inline-flex justify-start items-start gap-8">
        <div className="size- inline-flex flex-col justify-start items-start gap-3">
          <div className="justify-start text-neutral-900 text-2xl font-semibold font-['Cormorant_Garamond'] leading-9">Mange Notification</div>
          <div className="justify-start text-slate-500 text-base font-normal font-['Cormorant_Garamond'] leading-6">Manage how and when you receive updates about orders, deliveries, payments, and account activity.</div>
        </div>
      </div>
      <div className="self-stretch h-px relative bg-gray-100 rounded-[1px]" />
      <div className="self-stretch flex flex-col justify-end items-end gap-10">
        <div className="self-stretch flex flex-col justify-end items-end gap-10">
          <div className="self-stretch flex flex-col justify-start items-start gap-6">
            <div className="self-stretch flex flex-col justify-start items-start gap-3.5">
              <div className="self-stretch flex flex-col justify-start items-start gap-8">
                <div className="self-stretch inline-flex justify-between items-center">
                  <div className="size- inline-flex flex-col justify-center items-start gap-2">
                    <div className="justify-start text-neutral-900 text-xl font-medium font-['Urbanist'] leading-8">Invoices/Credit Notes</div>
                    <div className="w-96 justify-start text-zinc-800 text-base font-normal font-['Urbanist'] leading-6">Invoice/Credit Notes sent to your email.</div>
                  </div>
                  <div data-status="On" className="size- pl-5 pr-1 py-1 rounded-2xl outline outline-[1.50px] outline-offset-[-1.50px] outline-green-700 flex justify-end items-center gap-2.5">
                    <div className="size-4 bg-green-700 rounded-full" />
                  </div>
                </div>
                <div className="self-stretch inline-flex justify-between items-center">
                  <div className="size- inline-flex flex-col justify-center items-start gap-2">
                    <div className="justify-start text-neutral-900 text-xl font-medium font-['Urbanist'] leading-8">New Order Updates</div>
                    <div className="justify-start text-zinc-800 text-base font-normal font-['Urbanist'] leading-6">Receive notifications when new orders are created, updated, or completed.</div>
                  </div>
                  <div data-status="On" className="size- pl-5 pr-1 py-1 rounded-2xl outline outline-[1.50px] outline-offset-[-1.50px] outline-green-700 flex justify-end items-center gap-2.5">
                    <div className="size-4 bg-green-700 rounded-full" />
                  </div>
                </div>
                <div className="self-stretch inline-flex justify-between items-center">
                  <div className="size- inline-flex flex-col justify-center items-start gap-2">
                    <div className="justify-start text-neutral-900 text-xl font-medium font-['Urbanist'] leading-8">Delivery Notifications</div>
                    <div className="justify-start text-zinc-800 text-base font-normal font-['Urbanist'] leading-6">Stay informed about delivery schedules, delays, and order arrivals.</div>
                  </div>
                  <div data-status="On" className="size- pl-5 pr-1 py-1 rounded-2xl outline outline-[1.50px] outline-offset-[-1.50px] outline-green-700 flex justify-end items-center gap-2.5">
                    <div className="size-4 bg-green-700 rounded-full" />
                  </div>
                </div>
                <div className="self-stretch inline-flex justify-between items-center">
                  <div className="size- inline-flex flex-col justify-center items-start gap-2">
                    <div className="justify-start text-neutral-900 text-xl font-medium font-['Urbanist'] leading-8">Team Member Activity</div>
                    <div className="justify-start text-zinc-800 text-base font-normal font-['Urbanist'] leading-6">Stay updated on actions performed by team members within your venue account.</div>
                  </div>
                  <div data-status="On" className="size- pl-5 pr-1 py-1 rounded-2xl outline outline-[1.50px] outline-offset-[-1.50px] outline-green-700 flex justify-end items-center gap-2.5">
                    <div className="size-4 bg-green-700 rounded-full" />
                  </div>
                </div>
                <div className="self-stretch inline-flex justify-between items-center">
                  <div className="size- inline-flex flex-col justify-center items-start gap-2">
                    <div className="justify-start text-neutral-900 text-xl font-medium font-['Urbanist'] leading-8">System Notifications</div>
                    <div className="justify-start text-zinc-800 text-base font-normal font-['Urbanist'] leading-6">Receive important platform updates, maintenance notices, and security alerts.</div>
                  </div>
                  <div data-status="On" className="size- pl-5 pr-1 py-1 rounded-2xl outline outline-[1.50px] outline-offset-[-1.50px] outline-green-700 flex justify-end items-center gap-2.5">
                    <div className="size-4 bg-green-700 rounded-full" />
                  </div>
                </div>
              </div>
            </div>
            <div className="self-stretch h-px relative bg-gray-100 rounded-[1px]" />
          </div>
          <div className="w-48 h-14 px-6 py-3 bg-green-600 rounded-lg shadow-[0px_0px_0px_2px_rgba(245,253,250,1.00)] inline-flex justify-center items-center gap-3 overflow-hidden">
            <div className="size- flex justify-start items-end gap-2">
              <div className="justify-start text-white text-lg font-bold font-['Cormorant_Garamond'] leading-6">Save Changes</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
