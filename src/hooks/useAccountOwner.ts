import { useCallback, useEffect, useState } from "react";
import mockAccountOwner from "../data/mockAccountOwner";

export default function useAccountOwner() {
    const [accountOwner, setAccountOwner] = useState<any>(null);
    const [avatarFile, setAvatarFile] = useState<File | null>(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const fetchAccountOwner = useCallback(async () => {
        try {
            setLoading(true);

            // TODO: Replace with API
            await new Promise((resolve) => setTimeout(resolve, 500));

            setAccountOwner(mockAccountOwner);

            // Example:
            // const res = await getAccountOwner();
            // setAccountOwner(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchAccountOwner();
    }, [fetchAccountOwner]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setAccountOwner((prev: any) => ({
            ...(prev ?? {}),
            [name]: value,
        }));
    };

    const handleSubmit = async () => {
        if (!accountOwner) return;

        try {
            setSaving(true);

            const formData = new FormData();

            Object.entries(accountOwner).forEach(([key, value]) => {
                if (key === "avatar") return;

                formData.append(key, value?.toString() ?? "");
            });

            if (avatarFile) {
                formData.append("avatar", avatarFile);
            }

            console.log([...formData.entries()]);
            for (const [key, value] of formData.entries()) {
                console.log(key, value);
            }

            // await updateAccountOwner(formData);
            // await fetchAccountOwner();
        } catch (error) {
            console.error(error);
        } finally {
            setSaving(false);
        }
    };

    return {
        loading,
        saving,
        accountOwner,
        avatarFile,
        setAvatarFile,
        handleChange,
        handleSubmit,
        fetchAccountOwner,
    };
}