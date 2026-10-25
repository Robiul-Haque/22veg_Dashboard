import { useState } from "react";
import useTeamMembers from "../../../../hooks/useTeamMembers";
import Button from "../../../ui/Button";
import Loading from "../../../ui/Loading";
import TeamMemberRecords from "./TeamMemberRecords";
import InviteMemberModal from "./InviteMemberModal";

export default function TeamMembers() {
  const { loading, saving, teamMembers, handlePermissionChange, handleSubmit, handleDeleteMember } = useTeamMembers();
  const [openInviteModal, setOpenInviteModal] = useState(false);

  if (loading) return <Loading />;

  return (
    <>
      <div className="space-y-6 sm:space-y-8 font-cormorant">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
          <div className="flex flex-col gap-1 min-w-0">
            <h2 className="text-2xl sm:text-[32px] font-bold text-neutral-dark font-cormorant tracking-tight">
              Team Members
            </h2>
            <p className="text-[#64748B] text-sm sm:text-[16px] font-normal leading-6 font-cormorant">
              Manage staff access and permissions.
            </p>
          </div>

          <Button
            onClick={() => setOpenInviteModal(true)}
            className="w-full sm:w-auto shrink-0"
          >
            <div className="flex items-center justify-center gap-2">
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
              <span>Invite Staff Member</span>
            </div>
          </Button>
        </div>

        <TeamMemberRecords
          members={teamMembers}
          onPermissionChange={handlePermissionChange}
          onDelete={handleDeleteMember}
        />

        <div className="mt-6 sm:mt-8 flex justify-end">
          <Button
            onClick={handleSubmit}
            disabled={saving}
            className="w-full sm:w-auto"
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