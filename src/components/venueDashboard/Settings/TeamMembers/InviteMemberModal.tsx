import { X } from "lucide-react";
import Button from "../../../ui/Button";
import { Field } from "../../../ui/Field";
import Loading from "../../../ui/Loading";
import SelectField from "../../../ui/SelectField";

import useInviteMember from "../../../../hooks/useInviteMember";
import {
  permissionOptions,
  roleOptions,
} from "../../../../data/mockInviteMember";
import PermissionCheckbox from "./PermissionCheckbox";

interface InviteMemberModalProps {
  open: boolean;
  onClose: () => void;
}

export default function InviteMemberModal({
  open,
  onClose,
}: InviteMemberModalProps) {
  const {
    loading,
    saving,
    formData,
    handleChange,
    handlePermissionChange,
    handleSubmit,
  } = useInviteMember();

  if (!open) return null;

  if (loading) return <Loading />;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-xl rounded-3xl bg-white">

        {/* Header */}
        <div className="flex items-start justify-between p-6">
          <div>
            <h2 className="text-2xl font-semibold">
              Invite Staff Member
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              They'll receive an email invitation to join your venue account.
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-6 p-6 max-h-[70vh] overflow-y-auto">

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

          <div className="space-y-4">
            <h3 className="text-base font-semibold">
              Permissions
            </h3>

            <div className="space-y-3 rounded-2xl border p-4">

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
        <div className="flex justify-end gap-3  p-6">

          <Button
            variant="secondary"
            onClick={onClose}
          >
            Cancel
          </Button>

          <Button
            loading={saving}
            onClick={handleSubmit}
          >
            Send Invitation
          </Button>

        </div>
      </div>
    </div>
  );
}