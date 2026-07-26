import { useEffect, useState } from "react";
import mockBillingSubscription from "../data/mockBillingSubscription";


export default function useBillingSubscription() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [plan, setPlan] = useState<any>(null);
    const [infoCards, setInfoCards] = useState<any[]>([]);
    const [invoices, setInvoices] = useState<any[]>([]);
    useEffect(() => {
        fetchBillingSubscription();
    }, []);

    const fetchBillingSubscription = async () => {
        try {
            setLoading(true);

            // TODO: Replace with API call
            await new Promise((resolve) => setTimeout(resolve, 500));

            setPlan(mockBillingSubscription.plan);
            setInfoCards(mockBillingSubscription.infoCards);
            setInvoices(mockBillingSubscription.invoices);
        } catch (error) {
            console.error("Failed to fetch billing subscription", error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpgrade = async () => {
        try {
            setSaving(true);

            // TODO: Upgrade Plan API

            console.log("Upgrade Plan");
        } catch (error) {
            console.error(error);
        } finally {
            setSaving(false);
        }
    };

    const handleCancel = async () => {
        try {
            setSaving(true);

            // TODO: Cancel Subscription API

            console.log("Cancel Subscription");
        } catch (error) {
            console.error(error);
        } finally {
            setSaving(false);
        }
    };

    return {
        loading,
        saving,

        plan,
        infoCards,
        invoices,

        handleUpgrade,
        handleCancel,

        refetch: fetchBillingSubscription,
    };
}