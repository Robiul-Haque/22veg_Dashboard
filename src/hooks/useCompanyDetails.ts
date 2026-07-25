import { useCallback, useEffect, useState } from "react";
import mockCompanyDetails from "../data/mockCompanyDetails";

export default function useCompanyDetails() {
    const [companyDetails, setCompanyDetails] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const fetchCompanyDetails = useCallback(async () => {
        try {
            setLoading(true);

            // TODO: Replace with API
            await new Promise((resolve) => setTimeout(resolve, 500));

            setCompanyDetails(mockCompanyDetails);

            // Example:
            // const res = await getCompanyDetails();
            // setCompanyDetails(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchCompanyDetails();
    }, [fetchCompanyDetails]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setCompanyDetails((prev: any) => ({
            ...(prev ?? {}),
            [name]: value,
        }));
    };

    const handleSubmit = async () => {
        if (!companyDetails) return;

        try {
            setSaving(true);

            const formData = new FormData();

            Object.entries(companyDetails).forEach(([key, value]) => {
                if (value instanceof File) {
                    formData.append(key, value);
                } else {
                    formData.append(key, value?.toString() ?? "");
                }
            });

            console.log([...formData.entries()]);
            for (const [key, value] of formData.entries()) {
                console.log(key, value);
            }

            // await updateCompanyDetails(formData);
            // await fetchCompanyDetails();
        } catch (error) {
            console.error(error);
        } finally {
            setSaving(false);
        }
    };

    return {
        loading,
        saving,
        companyDetails,
        setCompanyDetails,
        handleChange,
        handleSubmit,
        fetchCompanyDetails,
    };
}