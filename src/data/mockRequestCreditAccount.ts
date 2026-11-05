const mockRequestCreditAccount = {
    step: 1,

    businessInformation: {
        registeredBusinessName: "",
        companyRegistrationNumber: "",
        vatNumber: "",
        registeredBusinessAddress: "",
        tradingName: "",
        yearsInBusiness: "",
        tradingAddress: "",
    },

    ownerInformation: {
        fullName: "",
        phoneNumber: "",
        emailAddress: "",
        position: "",
    },

    bankingDetails: {
        accountName: "",
        accountNumber: "",
        bankName: "",
        sortCode: "",
    },

    tradeReferences: {
        reference1: {
            companyName: "",
            emailAddress: "",
            contactAddress: "",
            phoneNumber: "",
            yearsTradingTogether: "2",
        },

        reference2: {
            companyName: "",
            emailAddress: "",
            contactAddress: "",
            phoneNumber: "",
            yearsTradingTogether: "2",
        },
    },

    creditAccount: {
        status: "Approved",
        title: "Credit Account",
        description: "30-day items for 5,000 limit",
        paymentSettingsTitle: "Payment Settings",
        paymentSettingsDescription:
            "Manage your payment method and credit account.",
    },
};

export default mockRequestCreditAccount;