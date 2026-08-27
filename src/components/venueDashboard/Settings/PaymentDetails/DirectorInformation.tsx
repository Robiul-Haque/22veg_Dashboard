import { Field } from "../../../ui/Field";
import { TextAreaField } from "../../../ui/TextAreaField";

export default function DirectorInformation({
  formData,
  handleChange,
}: any) {
  return (
    <div className="flex flex-col gap-6 font-cormorant text-left">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="flex flex-col gap-4">
          <Field
            label="First Name"
            name="firstName"
            placeholder="Type first name"
            value={formData?.firstName}
            onChange={(e: any) => handleChange("director", e)}
          />

          <Field
            label="Email Address"
            name="email"
            type="email"
            placeholder="Type email address"
            value={formData?.email}
            onChange={(e: any) => handleChange("director", e)}
          />

          <Field
            label="Date of Birth"
            name="dateOfBirth"
            type="date"
            value={formData?.dateOfBirth}
            onChange={(e: any) => handleChange("director", e)}
          />

          <TextAreaField
            label="Home Address"
            name="homeAddress"
            placeholder="Type home address"
            value={formData?.homeAddress}
            onChange={(e: any) => handleChange("director", e)}
          />
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-4">
          <Field
            label="Last Name"
            name="lastName"
            placeholder="Type last name"
            value={formData?.lastName}
            onChange={(e: any) => handleChange("director", e)}
          />

          <Field
            label="Phone Number"
            name="phone"
            placeholder="+44 7700 900000"
            value={formData?.phone}
            onChange={(e: any) => handleChange("director", e)}
          />
        </div>
      </div>
    </div>
  );
}