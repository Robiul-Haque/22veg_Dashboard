export interface BillingPlan {
    name: string;
    price: number;
    status: "Active" | "Cancelled";
}

export interface BillingInfoCard {
    id: number;
    label: string;
    value: string;
}

export interface InvoiceRecord {
    id: string;
    date: string;
    amount: string;
    status: "Paid" | "Failed";
}

const mockBillingSubscription = {
    plan: {
        name: "Supplier Single User Plan",
        price: 30,
        status: "Active",
    } as BillingPlan,

    infoCards: [
        {
            id: 1,
            label: "Renewal Date",
            value: "22 July 2026",
        },
        {
            id: 2,
            label: "Auto Renewal",
            value: "Enabled",
        },
        {
            id: 3,
            label: "Billing Cycle",
            value: "Monthly",
        },
    ] as BillingInfoCard[],

    invoices: [
        {
            id: "#72648252",
            date: "05 Feb, 2025",
            amount: "£22.00",
            status: "Paid",
        },
        {
            id: "#C5B9D8F4",
            date: "06 Feb, 2025",
            amount: "£19.99",
            status: "Failed",
        },
        {
            id: "#A1D6E0B8",
            date: "07 Feb, 2025",
            amount: "£40.00",
            status: "Paid",
        },
        {
            id: "#FFD7C1A0",
            date: "08 Feb, 2025",
            amount: "£30.00",
            status: "Paid",
        },
        {
            id: "#E3A0B5D2",
            date: "09 Feb, 2025",
            amount: "£25.00",
            status: "Paid",
        },
        {
            id: "#84C7D0E1",
            date: "10 Feb, 2025",
            amount: "£35.75",
            status: "Paid",
        },
        {
            id: "#FFC1A7E4",
            date: "11 Feb, 2025",
            amount: "£18.50",
            status: "Failed",
        },
        {
            id: "#B9D6D7C3",
            date: "12 Feb, 2025",
            amount: "£19.99",
            status: "Failed",
        },
        {
            id: "#A3C8C9D4",
            date: "15 Mar, 2025",
            amount: "£29.99",
            status: "Failed",
        },
    ] as InvoiceRecord[],
};

export default mockBillingSubscription;