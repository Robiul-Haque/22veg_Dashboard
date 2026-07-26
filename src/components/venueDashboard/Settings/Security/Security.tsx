import useSecurity from "../../../../hooks/useSecurity";
import Button from "../../../ui/Button";
import { Field } from "../../../ui/Field";
import Loading from "../../../ui/Loading";

export default function Security() {
  const {
    formData,
    loading,
    saving,
    handleChange,
    handleSave,
  } = useSecurity();

  if (loading) {
    return (
      <div className="rounded-2xl bg-white p-6">
        <Loading />
      </div>
    );
  }

  return (
    <div className="self-stretch rounded-2xl bg-white p-6 flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-3">
        <h2 className="text-2xl font-semibold text-neutral-900">
          Change Password
        </h2>

        <p className="text-base text-slate-500">
          Stay informed about your orders, deliveries, payments, and account
          activity by customizing your update preferences.
        </p>
      </div>

      <div className="h-px bg-gray-100" />

      {/* Form */}
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-5">
          <Field
            label="Current Password"
            type="password"
            name="currentPassword"
            placeholder="Type your current password"
            value={formData?.currentPassword ?? ""}
            onChange={handleChange}
          />

          <Field
            label="New Password"
            type="password"
            name="newPassword"
            placeholder="Type your new password"
            value={formData?.newPassword ?? ""}
            onChange={handleChange}
          />

          <Field
            label="Confirm New Password"
            type="password"
            name="confirmPassword"
            placeholder="Type your confirm new password"
            value={formData?.confirmPassword ?? ""}
            onChange={handleChange}
          />
        </div>

        {/* Action */}
        <div className="flex justify-end">
          <Button onClick={handleSave} disabled={saving}>
            {saving ? "Updating..." : "Update Password"}
          </Button>
        </div>
      </div>
    </div>
  );
}