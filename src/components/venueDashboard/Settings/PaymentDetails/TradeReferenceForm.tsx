import { Field } from "../../../ui/Field";
import SelectField from "../../../ui/SelectField";

interface TradeReferenceFormProps {
  title?: string;
  formData?: any;
  onChange?: any;
}

export default function TradeReferenceForm({
  title = "Reference 1",
  formData,
  onChange,
}: TradeReferenceFormProps) {
  return (
    <div className="w-full flex flex-col gap-4 font-cormorant text-left">
      <h3 className="text-xl font-bold text-[#0A0A0A] border-b border-gray-100 pb-2">
        {title}
      </h3>

      <div className="flex flex-col gap-4">
        <Field
          label="Company Name"
          name="companyName"
          value={formData?.companyName}
          placeholder="Type your company name"
          onChange={onChange}
        />

        <Field
          label="Email Address"
          name="email"
          type="email"
          value={formData?.email}
          placeholder="Example@gmail.com"
          onChange={onChange}
        />

        <Field
          label="Contact Address"
          name="address"
          value={formData?.address}
          placeholder="Enter contact address"
          onChange={onChange}
        />

        <Field
          label="Phone Number"
          name="phone"
          value={formData?.phone}
          placeholder="+44 7700 900000"
          onChange={onChange}
        />

        {/* Years Trading */}
        <SelectField
          label="Years Trading Together"
          name="years"
          value={formData?.years || "2"}
          onChange={onChange}
          placeholder="Select years"
          maxVisibleItems={2}
          options={[
            { label: "1", value: "1" },
            { label: "2", value: "2" },
            { label: "3", value: "3" },
            { label: "4", value: "4" },
            { label: "5+", value: "5+" },
          ]}
        />
      </div>
    </div>
  );
}