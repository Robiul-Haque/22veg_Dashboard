import { useCallback, useEffect, useState } from "react";
import mockTeamMembers from "../data/mockTeamMembers";

export default function useTeamMembers() {
  const [teamMembers, setTeamMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchTeamMembers = useCallback(async () => {
    try {
      setLoading(true);

      // TODO: Replace with API

      await new Promise((resolve) => setTimeout(resolve, 500));

      setTeamMembers(mockTeamMembers);

      // Example:
      // const res = await getTeamMembers();
      // setTeamMembers(res.data);

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTeamMembers();
  }, [fetchTeamMembers]);

  const handlePermissionChange = (
    memberId: string,
    permission: string,
    value: boolean
  ) => {
    setTeamMembers((prev: any[]) =>
      prev.map((member) =>
        member.id === memberId
          ? {
              ...member,
              permissions: {
                ...member.permissions,
                [permission]: value,
              },
            }
          : member
      )
    );
  };

  const handleSubmit = async () => {
    try {
      setSaving(true);

      console.log(teamMembers);

      // TODO
      // await updateTeamMembers(teamMembers);
      // await fetchTeamMembers();

    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  return {
    loading,
    saving,
    teamMembers,
    handlePermissionChange,
    handleSubmit,
    fetchTeamMembers,
  };
}