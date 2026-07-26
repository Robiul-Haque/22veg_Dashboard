import { Field } from "../../../ui/Field";

export default function BusinessInformation({
    formData,
    handleChange,
}: any) {

    return (
        <div className="rounded-2xl flex flex-col justify-center items-center gap-6">
            <div className="self-stretch grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="flex flex-col gap-6">
                    <Field
                        label="Registered Business Name"
                        name="registeredBusinessName"
                        value={
                            formData.businessInformation
                                ?.registeredBusinessName
                        }
                        onChange={(e: any) =>
                            handleChange({
                                ...e,
                                target: {
                                    ...e.target,
                                    section:
                                        "businessInformation",
                                },
                            })
                        }
                        placeholder="type your company name"
                    />

                    <Field
                        label="Company Registration Number"
                        name="companyRegistrationNumber"
                        value={
                            formData.businessInformation
                                ?.companyRegistrationNumber
                        }
                        onChange={(e: any) =>
                            handleChange({
                                ...e,
                                target: {
                                    ...e.target,
                                    section:
                                        "businessInformation",
                                },
                            })
                        }
                        placeholder="type your registration number"
                    />

                    <Field
                        label="VAT Number"
                        name="vatNumber"
                        value={
                            formData.businessInformation
                                ?.vatNumber
                        }
                        onChange={(e: any) =>
                            handleChange({
                                ...e,
                                target: {
                                    ...e.target,
                                    section:
                                        "businessInformation",
                                },
                            })
                        }
                        placeholder="GB123456789"
                    />

                    <Field
                        label="Registered Business Address"
                        name="registeredBusinessAddress"
                        value={
                            formData.businessInformation
                                ?.registeredBusinessAddress
                        }
                        onChange={(e: any) =>
                            handleChange({
                                ...e,
                                target: {
                                    ...e.target,
                                    section:
                                        "businessInformation",
                                },
                            })
                        }
                        placeholder="YourCompany@gmail.com"
                    />
                </div>

                <div className="flex flex-col gap-6">
                    <Field
                        label="Trading Name"
                        name="tradingName"
                        value={
                            formData.businessInformation
                                ?.tradingName
                        }
                        onChange={(e: any) =>
                            handleChange({
                                ...e,
                                target: {
                                    ...e.target,
                                    section:
                                        "businessInformation",
                                },
                            })
                        }
                        placeholder="type your trading name"
                    />

                    <Field
                        label="Years in business"
                        name="yearsInBusiness"
                        value={
                            formData.businessInformation
                                ?.yearsInBusiness
                        }
                        onChange={(e: any) =>
                            handleChange({
                                ...e,
                                target: {
                                    ...e.target,
                                    section:
                                        "businessInformation",
                                },
                            })
                        }
                        placeholder="type your years"
                    />

                    <Field
                        label="Trading Address"
                        name="tradingAddress"
                        value={
                            formData.businessInformation
                                ?.tradingAddress
                        }
                        onChange={(e: any) =>
                            handleChange({
                                ...e,
                                target: {
                                    ...e.target,
                                    section:
                                        "businessInformation",
                                },
                            })
                        }
                        placeholder="YourCompany@gmail.com"
                    />
                </div>

            </div>

        </div>
    );
}