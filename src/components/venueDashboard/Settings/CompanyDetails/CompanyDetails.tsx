import { useEffect, useState } from "react";
import mockCompanyDetails from "../../../../data/mockCompanyDetails";
import Loading from "../../../ui/Loading";
import Button from "../../../ui/Button";
import { TextAreaField } from "../../../ui/TextAreaField";
import { Field } from "../../../ui/Field";

export default function CompanyDetails() {
  const [companyDetails, setCompanyDetails] = useState<any>(null);

  useEffect(() => {
    // TODO: Replace with API call
    setTimeout(() => {
      setCompanyDetails(mockCompanyDetails);
    }, 500);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setCompanyDetails((prev: any) => ({
      ...(prev ?? {}),
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    if (!companyDetails) return;

    const formData = new FormData();

    formData.append("companyName", companyDetails.companyName ?? "");
    formData.append("registrationNumber", companyDetails.registrationNumber ?? "");
    formData.append("vatNumber", companyDetails.vatNumber ?? "");
    formData.append("registrationAddress", companyDetails.registrationAddress ?? "");
    formData.append("tradingName", companyDetails.tradingName ?? "");
    formData.append("yearsInBusiness", companyDetails.yearsInBusiness ?? "");
    formData.append("tradingAddress", companyDetails.tradingAddress ?? "");

    console.log(companyDetails);

    // TODO: API Call — formData পাঠাবেন
  };

  if (!companyDetails) {
    return <Loading />;
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col items-start gap-3">
        <div className="flex flex-col items-start justify-center gap-2">
          <div className="text-2xl font-semibold leading-9 text-neutral-900">
            Company Settings
          </div>
        </div>

        <div className="w-96 text-base font-normal leading-6 text-slate-500">
          Manage your account preferences, security, and notifications.
        </div>
      </div>

      <div className="my-8 h-px bg-zinc-100" />

      <div className="flex flex-col items-end gap-8">
        <div className="inline-flex w-full items-start justify-start gap-6">
          {/* Left */}
          <div className="inline-flex flex-1 flex-col items-start justify-start gap-6">
            <div className="flex w-full flex-col gap-3">
              <Field
                label="Company Name"
                name="companyName"
                value={companyDetails?.companyName ?? ""}
                placeholder="Type your company name"
                onChange={handleChange}
              />

              <Field
                label="Registration Number"
                name="registrationNumber"
                value={companyDetails?.registrationNumber ?? ""}
                placeholder="Type your registration number"
                onChange={handleChange}
              />

              <Field
                label="VAT Number"
                name="vatNumber"
                value={companyDetails?.vatNumber ?? ""}
                placeholder="GB123456789"
                onChange={handleChange}
              />

              <TextAreaField
                label="Registration Address"
                name="registrationAddress"
                value={companyDetails?.registrationAddress ?? ""}
                placeholder="Type your registration address"
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Right */}
          <div className="inline-flex flex-1 flex-col items-start justify-start gap-6">
            <div className="flex w-full flex-col gap-3">
              <Field
                label="Trading Name"
                name="tradingName"
                value={companyDetails?.tradingName ?? ""}
                placeholder="Type your trading name"
                onChange={handleChange}
              />

              <Field
                label="Years in Business"
                name="yearsInBusiness"
                value={companyDetails?.yearsInBusiness ?? ""}
                placeholder="Years in business"
                onChange={handleChange}
              />

              <TextAreaField
                label="Trading Address"
                name="tradingAddress"
                value={companyDetails?.tradingAddress ?? ""}
                placeholder="Type your trading address"
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <Button onClick={handleSubmit} className="">
          <span className="text-sm font-bold leading-5 text-white">
            Save Changes
          </span>
        </Button>
      </div>
    </div>
  );
}