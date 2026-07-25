import { useEffect, useState } from "react";
import Loading from "../../../ui/Loading";
import Button from "../../../ui/Button";
import { Field } from "../../../ui/Field";
import AvatarUpload from "../../../ui/AvatarUpload";
import mockAccountOwner from "../../../../data/mockAccountOwner";

export default function AccountOwner() {
  const [accountOwner, setAccountOwner] = useState<any>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);

  useEffect(() => {
    // TODO: Replace with API Call
    setTimeout(() => {
      setAccountOwner(mockAccountOwner);
    }, 500);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setAccountOwner((prev: any) => ({
      ...(prev ?? {}),
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    if (!accountOwner) return;

    const formData = new FormData();

    formData.append("fullName", accountOwner.fullName ?? "");
    formData.append("phoneNumber", accountOwner.phoneNumber ?? "");
    formData.append("email", accountOwner.email ?? "");
    formData.append("position", accountOwner.position ?? "");

    if (avatarFile) {
      formData.append("avatar", avatarFile);
    }

    console.log(accountOwner, avatarFile);

    // TODO: API Call — formData পাঠাবেন
  };

  if (!accountOwner) {
    return <Loading />;
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col items-start gap-3">
        <div className="flex flex-col items-start justify-center gap-2">
          <div className="text-2xl font-semibold leading-9 text-neutral-900">
            Account Owner Settings
          </div>
        </div>

        <div className="w-96 text-base font-normal leading-6 text-slate-500">
          Manage your account preferences, security, and notifications.
        </div>
      </div>

      <div className="my-8 h-px bg-zinc-100" />

      <div className="flex flex-col items-end gap-8">
        <div className="flex w-full flex-col gap-8">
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

        <Button onClick={handleSubmit}>
          <span className="text-sm font-bold leading-5 text-white">
            Save Changes
          </span>
        </Button>
      </div>
    </div>
  );
}