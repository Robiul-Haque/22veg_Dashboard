
export default function Security() {
  return (
    <div className="self-stretch p-8 bg-white rounded-2xl inline-flex flex-col justify-start items-start gap-8">
      <div className="self-stretch inline-flex justify-start items-start gap-8">
        <div className="size- inline-flex flex-col justify-start items-start gap-3">
          <div className="justify-start text-neutral-900 text-2xl font-semibold font-['Cormorant_Garamond'] leading-9">Change Password</div>
          <div className="justify-start text-slate-500 text-base font-normal font-['Cormorant_Garamond'] leading-6">Stay informed about your orders, deliveries, payments, and account activity by customizing your update preferences.</div>
        </div>
      </div>
      <div className="self-stretch h-px relative bg-gray-100 rounded-[1px]" />
      <div className="self-stretch flex flex-col justify-end items-end gap-10">
        <div className="self-stretch flex flex-col justify-end items-end gap-10">
          <div className="self-stretch flex flex-col justify-start items-start gap-5">
            <div className="self-stretch flex flex-col justify-start items-start gap-4">
              <div className="justify-start text-neutral-900 text-sm font-semibold font-['Cormorant_Garamond'] leading-6">Current Password</div>
              <div className="self-stretch p-3 bg-neutral-50 rounded-lg outline outline-1 outline-offset-[-1px] outline-zinc-100 inline-flex justify-start items-center overflow-hidden">
                <div className="justify-start text-neutral-600 text-xs font-normal font-['Cormorant_Garamond'] leading-4">type your current password</div>
              </div>
            </div>
            <div className="self-stretch flex flex-col justify-start items-start gap-4">
              <div className="justify-start text-neutral-900 text-sm font-semibold font-['Cormorant_Garamond'] leading-6">New Password</div>
              <div className="self-stretch p-3 bg-neutral-50 rounded-lg outline outline-1 outline-offset-[-1px] outline-zinc-100 inline-flex justify-start items-center overflow-hidden">
                <div className="justify-start text-neutral-600 text-xs font-normal font-['Cormorant_Garamond'] leading-4">type your new password</div>
              </div>
            </div>
            <div className="self-stretch flex flex-col justify-start items-start gap-4">
              <div className="justify-start text-neutral-900 text-sm font-semibold font-['Cormorant_Garamond'] leading-6">Confirm New Password</div>
              <div className="self-stretch p-3 bg-neutral-50 rounded-lg outline outline-1 outline-offset-[-1px] outline-zinc-100 inline-flex justify-start items-center overflow-hidden">
                <div className="justify-start text-neutral-600 text-xs font-normal font-['Cormorant_Garamond'] leading-4">type your confirm new password</div>
              </div>
            </div>
          </div>
          <div className="w-48 h-14 px-6 py-3 bg-green-600 rounded-lg shadow-[0px_0px_0px_2px_rgba(245,253,250,1.00)] inline-flex justify-center items-center gap-3 overflow-hidden">
            <div className="size- flex justify-start items-end gap-2">
              <div className="justify-start text-white text-lg font-bold font-['Cormorant_Garamond'] leading-6">Update Password</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
