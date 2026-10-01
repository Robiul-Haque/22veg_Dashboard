import { X } from "lucide-react";
import Button from "../../../ui/Button";
import { Field } from "../../../ui/Field";
import Loading from "../../../ui/Loading";
import SelectField from "../../../ui/SelectField";

import useInviteMember from "../../../../hooks/useInviteMember";
import { permissionOptions, roleOptions } from "../../../../data/mockInviteMember";
import PermissionCheckbox from "./PermissionCheckbox";

interface InviteMemberModalProps {
  open: boolean;
  onClose: () => void;
}

export default function InviteMemberModal({ open, onClose }: InviteMemberModalProps) {
  const { loading, saving, formData, handleChange, handlePermissionChange, handleSubmit } = useInviteMember();

  if (!open) return null;

  if (loading) return <Loading />;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4 overflow-y-auto">
      <div className="w-full max-w-xl max-h-[90vh] flex flex-col rounded-3xl bg-white shadow-xl">

        {/* Header */}
        <div className="flex items-start justify-between p-4 sm:p-6 border-b border-[#F4F4F4] shrink-0">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-[#111827]">
              Invite staff member
            </h2>

            <p className="mt-1 text-xs sm:text-sm text-[#9CA3AF]">
              They'll receive an email invitation to join your venue account.
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-5 p-4 sm:p-6 overflow-y-auto flex-1 font-cormorant">

          <Field
            label="Full Name"
            name="fullName"
            value={formData.fullName}
            placeholder="Alex Johnson"
            onChange={handleChange}
          />

          <Field
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            placeholder="alex@company.com"
            onChange={handleChange}
          />

          <SelectField
            label="Role"
            name="role"
            value={formData.role}
            placeholder="Select a role"
            options={roleOptions}
            onChange={handleChange}
          />

          <div className="space-y-3">
            <h3 className="text-base font-semibold text-[#111827]">
              Permissions
            </h3>

            <div className="space-y-3 rounded-2xl border border-[#F4F4F4] p-3 sm:p-4">

              {permissionOptions.map((permission) => (
                <PermissionCheckbox
                  key={permission.value}
                  label={permission.label}
                  description={permission.description}
                  checked={formData.permissions.includes(
                    permission.value
                  )}
                  onChange={() =>
                    handlePermissionChange(
                      permission.value
                    )
                  }
                />
              ))}

            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="flex flex-col-reverse sm:flex-row items-center sm:justify-end gap-3 p-4 sm:p-6 border-t border-[#F4F4F4] shrink-0">

          <Button
            variant="secondary"
            onClick={onClose}
            className="w-full sm:w-auto"
          >
            Cancel
          </Button>

          <Button
            loading={saving}
            onClick={async () => {
              const success = await handleSubmit();
              if (success) onClose();
            }}
            className="w-full sm:w-auto"
          >
            Send Invitation
          </Button>

        </div>
      </div>
    </div>
  );
}