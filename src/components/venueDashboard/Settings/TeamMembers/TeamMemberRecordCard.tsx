import PermissionSwitch from "../../../ui/PermissionSwitch";
import TeamMemberActions from "./TeamMemberActions";
import { normalizePermissions } from "../../../../utils/permissions";

interface Props {
  member: any;
  onPermissionChange?: (memberId: string, permission: string, value: boolean) => void;
  onDelete?: (memberId: string) => void;
}

export default function TeamMemberRecordCard({ member, onPermissionChange, onDelete }: Props) {
  const permissions = normalizePermissions(member?.permissions);
  const avatarSrc =
    member?.avatar ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(member?.fullName || "Staff")}&background=013220&color=fff`;

  return (
    <tr className="group border-b border-[#F0F0F0] hover:bg-[#FAFAFA] transition-colors duration-150 last:border-b-0">
      <td className="px-4 sm:px-6 py-3.5 sm:py-4 text-left">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src={avatarSrc}
            alt={member?.fullName ?? "Avatar"}
            className="h-10 w-10 shrink-0 rounded-full object-cover"
          />

          <div className="min-w-0 flex-1 truncate">
            <h4 className="text-sm font-medium text-neutral-900 truncate">
              {member?.fullName ?? "-"}
            </h4>

            <p className="text-xs text-slate-500 truncate">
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
          checked={permissions.orders ?? permissions.order ?? true}
          onChange={(value) =>
            onPermissionChange?.(member?.id, "orders", value)
          }
        />
      </td>

      <td className="px-4 text-center">
        <PermissionSwitch
          checked={permissions.companyDetails ?? true}
          onChange={(value) =>
            onPermissionChange?.(member?.id, "companyDetails", value)
          }
        />
      </td>

      <td className="px-4 text-center">
        <PermissionSwitch
          checked={permissions.documents ?? permissions.invoices ?? true}
          onChange={(value) =>
            onPermissionChange?.(member?.id, "documents", value)
          }
        />
      </td>

      <td className="px-4 text-center">
        <PermissionSwitch
          checked={permissions.favourites ?? true}
          onChange={(value) =>
            onPermissionChange?.(member?.id, "favourites", value)
          }
        />
      </td>

      <td className="px-4 text-center">
        <PermissionSwitch
          checked={permissions.teamMembers ?? true}
          onChange={(value) =>
            onPermissionChange?.(member?.id, "teamMembers", value)
          }
        />
      </td>

      <td className="px-3 sm:px-4 pr-5 sm:pr-7 text-right">
        <TeamMemberActions
          member={member}
          onDelete={() => member?.id && onDelete?.(member.id)}
        />
      </td>
    </tr>
  );
}