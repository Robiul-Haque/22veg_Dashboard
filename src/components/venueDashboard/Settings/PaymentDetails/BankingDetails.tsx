import { Field } from "../../../ui/Field";
import { TextAreaField } from "../../../ui/TextAreaField";

export default function BankingDetails({
  formData,
  handleChange,
}: any) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Left */}
      <div className="space-y-6">
        <Field
          label="Account Name"
          name="accountName"
          placeholder="Type account name"
          value={formData.accountName}
          onChange={(e: any) =>
            handleChange("bankingDetails", e)
          }
        />

        <Field
          label="Bank Name"
          name="bankName"
          placeholder="Type bank name"
          value={formData.bankName}
          onChange={(e: any) =>
            handleChange("bankingDetails", e)
          }
        />

        <TextAreaField
          label="Bank Address"
          name="bankAddress"
          rows={4}
          placeholder="Type bank address"
          value={formData.bankAddress}
          onChange={(e: any) =>
            handleChange("bankingDetails", e)
          }
        />
      </div>

      {/* Right */}
      <div className="space-y-6">
        <Field
          label="Account Number"
          name="accountNumber"
          placeholder="Type account number"
          value={formData.accountNumber}
          onChange={(e: any) =>
            handleChange("bankingDetails", e)
          }
        />

        <Field
          label="Sort Code"
          name="sortCode"
          placeholder="00-00-00"
          value={formData.sortCode}
          onChange={(e: any) =>
            handleChange("bankingDetails", e)
          }
        />
      </div>
    </div>
  );
}