import useAccountOwner from "../../../../hooks/useAccountOwner";
import AvatarUpload from "../../../ui/AvatarUpload";
import Button from "../../../ui/Button";
import { Field } from "../../../ui/Field";
import Loading from "../../../ui/Loading";

export default function AccountOwner() {
  const {
    loading,
    saving,
    accountOwner,
    avatarFile,
    setAvatarFile,
    handleChange,
    handleSubmit,
  } = useAccountOwner();

  if (loading) {
    return <Loading />;
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col items-start gap-3">
        <div className="flex flex-col items-start justify-center gap-2">
          <h2 className="text-[32px] font-bold text-neutral-dark font-cormorant tracking-tight">
            Account Owner Settings
          </h2>
        </div>

        <p className="w-96 text-[#64748B] text-[16px] font-normal leading-6 font-cormorant mt-1.5">
          Manage the primary account owner's profile and contact details.
        </p>
      </div>

      <div className="my-8 h-px bg-zinc-100" />

      <div className="flex flex-col items-end gap-6">
        <div className="flex w-full flex-col gap-6">
          <AvatarUpload
            image={accountOwner?.avatar}
            file={avatarFile}
            onChange={setAvatarFile}
          />

          <div className="flex w-full gap-6">
            {/* Left */}
            <div className="flex flex-1 flex-col gap-3">
              <Field
                label="Full Name"
                name="fullName"
                value={accountOwner?.fullName ?? ""}
                placeholder="Type full name"
                onChange={handleChange}
              />

              <Field
                label="Phone Number"
                name="phoneNumber"
                value={accountOwner?.phoneNumber ?? ""}
                placeholder="Type phone number"
                onChange={handleChange}
              />
            </div>

            {/* Right */}
            <div className="flex flex-1 flex-col gap-3">
              <Field
                label="Email Address"
                name="email"
                value={accountOwner?.email ?? ""}
                placeholder="Type email address"
                onChange={handleChange}
              />

              <Field
                label="Position"
                name="position"
                value={accountOwner?.position ?? ""}
                placeholder="Owner / Director"
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <Button onClick={handleSubmit} disabled={saving}>
          <span className="text-sm font-bold leading-5 text-white">
            {saving ? "Saving..." : "Save Changes"}
          </span>
        </Button>
      </div>
    </div>
  );
}