import useCompanyDetails from "../../../../hooks/useCompanyDetails";
import Button from "../../../ui/Button";
import { Field } from "../../../ui/Field";
import Loading from "../../../ui/Loading";
import { TextAreaField } from "../../../ui/TextAreaField";

export default function CompanyDetails() {
  const {
    loading,
    saving,
    companyDetails,
    handleChange,
    handleSubmit,
  } = useCompanyDetails();

  if (loading) {
    return <Loading />;
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col items-start gap-3">
        <div className="flex flex-col items-start justify-center gap-2">
          <h2 className="text-[32px] font-bold text-neutral-dark font-cormorant tracking-tight">
            Company Settings
          </h2>
        </div>

        <p className="w-96 text-[#64748B] text-[16px] font-normal leading-6 font-cormorant mt-1.5">
          Manage your company information, registration, and trading details.
        </p>
      </div>

      <div className="my-8 h-px bg-zinc-100" />

      <div className="flex flex-col items-end gap-6">
        <div className="flex w-full gap-6">
          {/* Left */}
          <div className="flex flex-1 flex-col gap-3">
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

          {/* Right */}
          <div className="flex flex-1 flex-col gap-3">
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

        <Button
          onClick={handleSubmit}
          disabled={saving}
        >
          <span className="text-sm font-bold leading-5 text-white">
            {saving ? "Saving..." : "Save Changes"}
          </span>
        </Button>
      </div>
    </div>
  );
}