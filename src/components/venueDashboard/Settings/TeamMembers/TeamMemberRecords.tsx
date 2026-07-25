import TeamMemberRecordCard from "./TeamMemberRecordCard";

interface Props {
  members: any;
  onPermissionChange?: (
    memberId: string,
    permission: string,
    value: boolean
  ) => void;
}

const columns = [
  "Family Member",
  "Role",
  "Order",
  "Credit",
  "Invoices",
  "Statements",
  "Manage Product",
  "Manage Team",
  "Action",
];

export default function TeamMemberRecords({
  members,
  onPermissionChange,
}: Props) {
  if (!members) {
    return (
      <div className="rounded-3xl bg-white p-10 text-center text-neutral-500">
        No records found.
      </div>
    );
  }

  if (!Array.isArray(members) || members.length === 0) {
    return (
      <div className="rounded-3xl bg-white p-10 text-center text-neutral-500">
        No team members available.
      </div>
    );
  }

  return (
    <div className=" overflow-x-auto">
      <table className="w-full border border-zinc-100 rounded-xl overflow-hidden border-separate border-spacing-0">
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th
                key={index}
                className="bg-zinc-100 h-14 px-4 text-center text-base font-medium border-b border-zinc-100 whitespace-nowrap"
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
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}