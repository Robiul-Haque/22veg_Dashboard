import { Field } from "../../../ui/Field";
import { TextAreaField } from "../../../ui/TextAreaField";

export default function BusinessInformation({
  formData,
  handleChange,
}: any) {
  return (
    <div className="flex flex-col gap-6 font-cormorant text-left">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="flex flex-col gap-4">
          <Field
            label="Registered Business Name"
            name="registeredBusinessName"
            value={formData?.registeredBusinessName}
            onChange={(e: any) =>
              handleChange("businessInformation", e)
            }
            placeholder="Type your company name"
          />

          <Field
            label="Company Registration Number"
            name="companyRegistrationNumber"
            value={formData?.companyRegistrationNumber}
            onChange={(e: any) =>
              handleChange("businessInformation", e)
            }
            placeholder="Type your registration number"
          />

          <Field
            label="VAT Number"
            name="vatNumber"
            value={formData?.vatNumber}
            onChange={(e: any) =>
              handleChange("businessInformation", e)
            }
            placeholder="GB123456789"
          />

          <TextAreaField
            label="Registered Business Address"
            name="registeredBusinessAddress"
            value={formData?.registeredBusinessAddress}
            onChange={(e: any) =>
              handleChange("businessInformation", e)
            }
            placeholder="Type registered business address"
          />
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-4">
          <Field
            label="Trading Name"
            name="tradingName"
            value={formData?.tradingName}
            onChange={(e: any) =>
              handleChange("businessInformation", e)
            }
            placeholder="Type your trading name"
          />

          <Field
            label="Years in Business"
            name="yearsInBusiness"
            value={formData?.yearsInBusiness}
            onChange={(e: any) =>
              handleChange("businessInformation", e)
            }
            placeholder="Type years in business"
          />

          <TextAreaField
            label="Trading Address"
            name="tradingAddress"
            value={formData?.tradingAddress}
            onChange={(e: any) =>
              handleChange("businessInformation", e)
            }
            placeholder="Type trading address"
          />
        </div>
      </div>
    </div>
  );
}