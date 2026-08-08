import PermissionSwitch from "../../../ui/PermissionSwitch";
import TeamMemberActions from "./TeamMemberActions";

interface Props {
  member: any;
  onPermissionChange?: (
    memberId: string,
    permission: string,
    value: boolean
  ) => void;
}

export default function TeamMemberRecordCard({
  member,
  onPermissionChange,
}: Props) {
  return (
    <tr className="border-b border-zinc-100">
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <img
            src={member?.avatar}
            alt={member?.fullName ?? "Avatar"}
            className="h-10 w-10 rounded-full object-cover"
          />

          <div>
            <h4 className="text-sm font-medium text-neutral-900">
              {member?.fullName ?? "-"}
            </h4>

            <p className="text-xs text-slate-500">
              {member?.email ?? "-"}
            </p>
          </div>
        </div>
      </td>

      <td className="px-4 text-center">
        {member?.role ?? "-"}
      </td>

      <td className="px-4 text-center">
        <PermissionSwitch
          checked={member?.permissions?.orders ?? member?.permissions?.order ?? true}
          onChange={(value) =>
            onPermissionChange?.(member?.id, "orders", value)
          }
        />
      </td>

      <td className="px-4 text-center">
        <PermissionSwitch
          checked={member?.permissions?.companyDetails ?? true}
          onChange={(value) =>
            onPermissionChange?.(member?.id, "companyDetails", value)
          }
        />
      </td>

      <td className="px-4 text-center">
        <PermissionSwitch
          checked={member?.permissions?.documents ?? member?.permissions?.invoices ?? true}
          onChange={(value) =>
            onPermissionChange?.(member?.id, "documents", value)
          }
        />
      </td>

      <td className="px-4 text-center">
        <PermissionSwitch
          checked={member?.permissions?.favourites ?? true}
          onChange={(value) =>
            onPermissionChange?.(member?.id, "favourites", value)
          }
        />
      </td>

      <td className="px-4">
        <TeamMemberActions member={member} />
      </td>
    </tr>
  );
}