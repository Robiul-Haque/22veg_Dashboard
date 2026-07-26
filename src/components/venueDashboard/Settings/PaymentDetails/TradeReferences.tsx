import TradeReferenceForm from "./TradeReferenceForm";

interface TradeReferencesProps {
  formData?: any;
  handleChange?: any;
}

export default function TradeReferences({
  formData,
  handleChange,
}: TradeReferencesProps) {
  return (
    <div
      className="
        self-stretch rounded-2xl
        flex flex-col md:flex-row gap-6
      "
    >
      {/* Reference 1 */}
      <TradeReferenceForm
        title="Reference 1"
        formData={formData?.reference1}
        onChange={(e: any) =>
          handleChange("reference1", e)
        }
      />


      {/* Reference 2 */}
      <TradeReferenceForm
        title="Reference 2"
        formData={formData?.reference2}
        onChange={(e: any) =>
          handleChange("reference2", e)
        }
      />
    </div>
  );
}