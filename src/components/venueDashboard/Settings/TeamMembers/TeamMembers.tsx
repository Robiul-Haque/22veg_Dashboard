import { useState } from "react";
import useTeamMembers from "../../../../hooks/useTeamMembers";
import Button from "../../../ui/Button";
import Loading from "../../../ui/Loading";
import TeamMemberRecords from "./TeamMemberRecords";
import InviteMemberModal from "./InviteMemberModal";

export default function TeamMembers() {
  const {
    loading,
    saving,
    teamMembers,
    handlePermissionChange,
    handleSubmit,
  } = useTeamMembers();

  const [openInviteModal, setOpenInviteModal] =
    useState(false);

  if (loading) {
    return <Loading />;
  }

  return (
    <>
      <div className="space-y-8 font-cormorant">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-3">
            <div>
              <h2 className="text-[32px] font-bold text-neutral-dark font-cormorant tracking-tight">
                Team Members
              </h2>
            </div>

            <p className="text-[#64748B] text-[16px] font-normal leading-6 font-cormorant mt-1.5">
              Manage staff access and permissions.
            </p>
          </div>

          <Button
            onClick={() => setOpenInviteModal(true)}
          >
            <div className="flex items-center gap-2">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 5V19" />
                <path d="M5 12H19" />
              </svg>

              Invite Staff Member
            </div>
          </Button>
        </div>

        <div className="my-8 h-px bg-zinc-100" />

        <TeamMemberRecords
          members={teamMembers}
          onPermissionChange={handlePermissionChange}
        />

        <div className="mt-8 flex justify-end">
          <Button
            onClick={handleSubmit}
            disabled={saving}
          >
            <span className="text-sm font-bold text-white">
              {saving ? "Saving..." : "Save Changes"}
            </span>
          </Button>
        </div>
      </div>

      <InviteMemberModal
        open={openInviteModal}
        onClose={() => setOpenInviteModal(false)}
      />
    </>
  );
}