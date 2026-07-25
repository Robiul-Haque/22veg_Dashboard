
export default function InviteMemberModal() {
    return (
        <div className="w-[512px] max-w-[512px] p-6 relative bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-color-azure-90 inline-flex flex-col justify-start items-start">
  <div className="w-[512px] h-[684px] left-0 top-0 absolute bg-color-white--0_2% rounded-xl shadow-[0px_4px_6px_-4px_rgba(0,0,0,0.10)] shadow-lg" />
  <div className="size-lf-stretch inline-flex flex-col justify-start items-start">
    <div className="self-stretch pb-1.5 flex flex-col justify-start items-start">
      <div className="self-stretch flex flex-col justify-start items-start">
        <div className="self-stretch justify-center text-color-azure-7 text-lg font-semibold font-['Cormorant_Garamond'] leading-4">Invite staff member</div>
      </div>
    </div>
    <div className="self-stretch flex flex-col justify-start items-start">
      <div className="self-stretch justify-center text-color-grey-40 text-sm font-normal font-['Cormorant_Garamond'] leading-5">They&apos;ll receive an email invitation to join your supplier account.</div>
    </div>
  </div>
  <div className="self-stretch inline-flex flex-col justify-start items-start gap-5">
    <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start gap-[1.50px]">
      <div className="justify-center text-color-azure-7 text-sm font-semibold font-['Cormorant_Garamond'] leading-5">Full Name</div>
      <div className="self-stretch h-9 relative bg-color-white--0_2% rounded-[10px] shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.10)] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.10)] outline outline-1 outline-offset-[-1px] outline-color-azure-90 overflow-hidden">
        <div className="h-5 pr-96 left-[13px] top-[8.50px] absolute inline-flex flex-col justify-start items-start overflow-hidden">
          <div className="justify-center text-color-grey-40 text-sm font-normal font-['Cormorant_Garamond']">Alex Johnson</div>
        </div>
      </div>
    </div>
    <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start gap-[1.50px]">
      <div className="justify-center text-color-azure-7 text-sm font-semibold font-['Cormorant_Garamond'] leading-5">Email Address</div>
      <div className="self-stretch h-9 relative bg-color-white--0_2% rounded-[10px] shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.10)] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.10)] outline outline-1 outline-offset-[-1px] outline-color-azure-90 overflow-hidden">
        <div className="h-5 pr-80 left-[13px] top-[8.50px] absolute inline-flex flex-col justify-start items-start overflow-hidden">
          <div className="justify-center text-color-grey-40 text-sm font-normal font-['Cormorant_Garamond']">alex@acme.co.uk</div>
        </div>
      </div>
    </div>
    <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start gap-[1.50px]">
      <div className="justify-center text-color-azure-7 text-sm font-semibold font-['Cormorant_Garamond'] leading-5">Role</div>
      <div className="self-stretch h-9 px-3 py-2 relative rounded-[10px] outline outline-1 outline-offset-[-1px] outline-color-azure-90 inline-flex justify-between items-center">
        <div className="w-[462px] h-9 left-0 top-0 absolute bg-color-white--0_2% rounded-[10px] shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.10)] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.10)]" />
        <div className="size- inline-flex flex-col justify-start items-center overflow-hidden">
          <div className="text-center justify-center text-color-grey-40 text-sm font-normal font-['Cormorant_Garamond'] leading-5">Select a role</div>
        </div>
        <div className="size-4 relative opacity-50 overflow-hidden">
          <div className="w-2 h-1 left-[4px] top-[6px] absolute outline outline-[1.33px] outline-offset-[-0.67px] outline-color-grey-40" />
        </div>
      </div>
    </div>
    <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start gap-2.5">
      <div className="justify-center text-color-azure-7 text-sm font-semibold font-['Cormorant_Garamond'] leading-5">Permissions</div>
      <div className="self-stretch p-3 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-color-azure-90 flex flex-col justify-start items-start gap-2">
        <div className="self-stretch inline-flex justify-start items-center gap-3">
          <div className="size-4 relative bg-color-green-38 rounded-lg outline outline-1 outline-offset-[-1px] outline-color-green-38 inline-flex flex-col justify-start items-start">
            <div className="size-4 left-0 top-0 absolute bg-color-white--0_2% rounded-lg shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.10)] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.10)]" />
            <div className="size-lf-stretch flex flex-col justify-start items-start">
              <div className="size-4 relative overflow-hidden">
                <div className="w-2.5 h-2 left-[2.67px] top-[4px] absolute outline outline-[1.33px] outline-offset-[-0.67px] outline-color-grey-99-2" />
              </div>
            </div>
          </div>
          <div className="size- inline-flex flex-col justify-start items-start">
            <div className="justify-center text-color-azure-7 text-sm font-normal font-['Cormorant_Garamond'] leading-5">Manage Products</div>
          </div>
        </div>
        <div className="self-stretch inline-flex justify-start items-center gap-3">
          <div className="size-4 relative bg-color-green-38 rounded-lg outline outline-1 outline-offset-[-1px] outline-color-green-38 inline-flex flex-col justify-start items-start">
            <div className="size-4 left-0 top-0 absolute bg-color-white--0_2% rounded-lg shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.10)] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.10)]" />
            <div className="size-lf-stretch flex flex-col justify-start items-start">
              <div className="size-4 relative overflow-hidden">
                <div className="w-2.5 h-2 left-[2.67px] top-[4px] absolute outline outline-[1.33px] outline-offset-[-0.67px] outline-color-grey-99-2" />
              </div>
            </div>
          </div>
          <div className="size- inline-flex flex-col justify-start items-start">
            <div className="justify-center text-color-azure-7 text-sm font-normal font-['Cormorant_Garamond'] leading-5">Manage Orders</div>
          </div>
        </div>
        <div className="self-stretch inline-flex justify-start items-center gap-3">
          <div className="size-4 relative bg-color-green-38 rounded-lg outline outline-1 outline-offset-[-1px] outline-color-green-38 inline-flex flex-col justify-start items-start">
            <div className="size-4 left-0 top-0 absolute bg-color-white--0_2% rounded-lg shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.10)] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.10)]" />
            <div className="size-lf-stretch flex flex-col justify-start items-start">
              <div className="size-4 relative overflow-hidden">
                <div className="w-2.5 h-2 left-[2.67px] top-[4px] absolute outline outline-[1.33px] outline-offset-[-0.67px] outline-color-grey-99-2" />
              </div>
            </div>
          </div>
          <div className="size- inline-flex flex-col justify-start items-start">
            <div className="justify-center text-color-azure-7 text-sm font-normal font-['Cormorant_Garamond'] leading-5">Manage Delivery</div>
          </div>
        </div>
        <div className="self-stretch inline-flex justify-start items-center gap-3">
          <div className="size-4 relative bg-color-green-38 rounded-lg outline outline-1 outline-offset-[-1px] outline-color-green-38 inline-flex flex-col justify-start items-start">
            <div className="size-4 left-0 top-0 absolute bg-color-white--0_2% rounded-lg shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.10)] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.10)]" />
            <div className="size-lf-stretch flex flex-col justify-start items-start">
              <div className="size-4 relative overflow-hidden">
                <div className="w-2.5 h-2 left-[2.67px] top-[4px] absolute outline outline-[1.33px] outline-offset-[-0.67px] outline-color-grey-99-2" />
              </div>
            </div>
          </div>
          <div className="size- inline-flex flex-col justify-start items-start">
            <div className="justify-center text-color-azure-7 text-sm font-normal font-['Cormorant_Garamond'] leading-5">Received</div>
          </div>
        </div>
        <div className="self-stretch h-5 relative">
          <div className="size-4 left-[-1px] top-[1px] absolute rounded-lg outline outline-1 outline-offset-[-1px] outline-color-green-38 inline-flex flex-col justify-center items-start">
            <div className="size-4 bg-color-white--0_2% rounded-lg shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.10)] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.10)]" />
          </div>
          <div className="size- left-[28px] top-0 absolute inline-flex flex-col justify-start items-start">
            <div className="justify-center text-color-azure-7 text-sm font-normal font-['Cormorant_Garamond'] leading-5">Manage Team Members</div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div className="size-lf-stretch inline-flex justify-end items-start gap-[0px]">
    <div className="h-9 pr-2 inline-flex flex-col justify-start items-start">
      <div className="h-9 px-4 pt-1.5 pb-2 relative bg-white rounded-[10px] outline outline-1 outline-offset-[-1px] outline-color-azure-90 inline-flex justify-center items-center">
        <div className="w-20 h-9 left-0 top-0 absolute bg-color-white--0_2% rounded-[10px] shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.10)] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.10)]" />
        <div className="text-center justify-center text-color-azure-7 text-sm font-semibold font-['Cormorant_Garamond'] leading-5">Cancel</div>
      </div>
    </div>
    <div className="h-9 px-4 py-2 relative bg-color-green-38 rounded-[10px] flex justify-center items-center gap-2">
      <div className="w-36 h-9 left-0 top-0 absolute bg-color-white--0_2% rounded-[10px] shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.10)] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.10)]" />
      <div className="size-4 relative overflow-hidden">
        <div className="w-2.5 h-0 left-[3.33px] top-[8px] absolute outline outline-[1.33px] outline-offset-[-0.67px] outline-color-grey-99-2" />
        <div className="w-0 h-2.5 left-[8px] top-[3.33px] absolute outline outline-[1.33px] outline-offset-[-0.67px] outline-color-grey-99-2" />
      </div>
      <div className="text-center justify-center text-color-grey-99-2 text-sm font-semibold font-['Cormorant_Garamond'] leading-5">Send invitation</div>
    </div>
  </div>
  <div className="size- left-[479px] top-[17px] absolute opacity-70 rounded-lg inline-flex flex-col justify-start items-start">
    <div className="size-4 relative overflow-hidden">
      <div className="size-2 left-[4px] top-[4px] absolute outline outline-[1.33px] outline-offset-[-0.67px] outline-color-azure-7" />
      <div className="size-2 left-[4px] top-[4px] absolute outline outline-[1.33px] outline-offset-[-0.67px] outline-color-azure-7" />
    </div>
  </div>
</div>
    )
}
