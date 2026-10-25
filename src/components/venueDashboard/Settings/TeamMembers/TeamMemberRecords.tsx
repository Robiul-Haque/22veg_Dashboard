import TeamMemberRecordCard from "./TeamMemberRecordCard";

interface Props {
  members: any;
  onPermissionChange?: (memberId: string, permission: string, value: boolean) => void;
  onDelete?: (memberId: string) => void;
}

const columns = ["Staff Member", "Role", "Orders", "Company Details", "Documents", "Favourites", "Team Members", ""];

export default function TeamMemberRecords({ members, onPermissionChange, onDelete }: Props) {
  if (!members) return (<div className="rounded-3xl bg-white p-10 text-center text-neutral-500">No records found.</div>);
  if (!Array.isArray(members) || members.length === 0) return (<div className="rounded-3xl bg-white p-10 text-center text-neutral-500">No team members available.</div>);

  return (
    <div className="overflow-hidden rounded-3xl border border-[#F4F4F4] bg-white shadow-xs font-cormorant text-left">
      <div className="overflow-x-auto scrollbar-none">
        <table className="table-fixed w-full min-w-225 border-separate border-spacing-0 font-cormorant text-left">
            <colgroup>
              <col className="w-[20%]" />
              <col className="w-[11%]" />
              <col className="w-[10%]" />
              <col className="w-[13%]" />
              <col className="w-[11%]" />
              <col className="w-[11%]" />
              <col className="w-[12%]" />
              <col className="w-[12%]" />
            </colgroup>
            <thead>
              <tr className="bg-[#F8F9FA] border-b border-[#F0F0F0]">
                {columns.map((column, index) => (
                  <th
                    key={index}
                    className={`px-3 sm:px-4 py-3.5 font-cormorant text-xs sm:text-sm font-bold text-[#363B54] whitespace-nowrap ${index === 0 ? "text-left pl-4 sm:pl-6" : index === columns.length - 1 ? "text-right pr-5 sm:pr-7" : "text-center"}`}
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {members.map((member: any, index: number) => (
                <TeamMemberRecordCard
                  key={member?.id ?? index}
                  member={member}
                  onPermissionChange={onPermissionChange}
                  onDelete={onDelete}
                />
              ))}
            </tbody>
          </table>
        </div>
    </div>
  );
}