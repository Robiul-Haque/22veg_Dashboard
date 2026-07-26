import { useEffect, useState } from "react";
import { mockInviteMember } from "../data/mockInviteMember";

export default function useInviteMember() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState<any>({
    fullName: "",
    email: "",
    role: "",
    permissions: [],
  });

  useEffect(() => {
    fetchInviteMember();
  }, []);

  const fetchInviteMember = async () => {
    try {
      setLoading(true);

      // TODO: Replace with API
      await new Promise((resolve) => setTimeout(resolve, 500));

      setFormData(mockInviteMember);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev: any) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePermissionChange = (permission: string) => {
    setFormData((prev: any) => {
      const exists = prev.permissions.includes(permission);

      return {
        ...prev,
        permissions: exists
          ? prev.permissions.filter(
              (item: string) => item !== permission
            )
          : [...prev.permissions, permission],
      };
    });
  };

  const handleSubmit = async () => {
    try {
      setSaving(true);

      // TODO: Replace with API

      console.log(formData);
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  return {
    loading,
    saving,

    formData,

    handleChange,
    handlePermissionChange,
    handleSubmit,
  };
}