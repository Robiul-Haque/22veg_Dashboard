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
          checked={member?.permissions?.order ?? false}
          onChange={(value) =>
            onPermissionChange?.(member?.id, "order", value)
          }
        />
      </td>

      <td className="px-4 text-center">
        <PermissionSwitch
          checked={member?.permissions?.credit ?? false}
          onChange={(value) =>
            onPermissionChange?.(member?.id, "credit", value)
          }
        />
      </td>

      <td className="px-4 text-center">
        <PermissionSwitch
          checked={member?.permissions?.invoices ?? false}
          onChange={(value) =>
            onPermissionChange?.(member?.id, "invoices", value)
          }
        />
      </td>

      <td className="px-4 text-center">
        <PermissionSwitch
          checked={member?.permissions?.statements ?? false}
          onChange={(value) =>
            onPermissionChange?.(member?.id, "statements", value)
          }
        />
      </td>

      <td className="px-4 text-center">
        <PermissionSwitch
          checked={member?.permissions?.manageProduct ?? false}
          onChange={(value) =>
            onPermissionChange?.(member?.id, "manageProduct", value)
          }
        />
      </td>

      <td className="px-4 text-center">
        <PermissionSwitch
          checked={member?.permissions?.manageTeam ?? false}
          onChange={(value) =>
            onPermissionChange?.(member?.id, "manageTeam", value)
          }
        />
      </td>

      <td className="px-4">
        <TeamMemberActions member={member} />
      </td>
    </tr>
  );
}