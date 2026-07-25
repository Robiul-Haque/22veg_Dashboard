import { useEffect, useState } from "react";
import mockSecurity from "../data/mockSecurity";

export default function useSecurity() {
    const [formData, setFormData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchSecurity();
    }, []);

    const fetchSecurity = async () => {
        try {
            setLoading(true);

            // TODO:
            // const res = await api.get("/security")
            // setFormData(res.data)

            setTimeout(() => {
                setFormData(mockSecurity);
                setLoading(false);
            }, 500);
        } catch (error) {
            console.error(error);
            setFormData({
                currentPassword: "",
                newPassword: "",
                confirmPassword: "",
            });
            setLoading(false);
        }
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const { name, value } = e.target;

        setFormData((prev: any) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSave = async () => {
        if (!formData) return;

        try {
            setSaving(true);

            const payload = {
                currentPassword: formData.currentPassword ?? "",
                newPassword: formData.newPassword ?? "",
                confirmPassword: formData.confirmPassword ?? "",
            };

            // Console output
            console.log(payload);

            // TODO:
            // await api.put("/security/password", payload);

            await new Promise((resolve) =>
                setTimeout(resolve, 1000)
            );
        } catch (error) {
            console.error(error);
        } finally {
            setSaving(false);
        }
    };
    return {
        formData,
        loading,
        saving,
        handleChange,
        handleSave,
    };
}